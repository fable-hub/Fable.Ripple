namespace Fable.Ripple.Devtools

open Fable.Ripple
open Fable.Ripple.Dom

/// The in-page devtools for Fable.Ripple.
[<RequireQualifiedAccess>]
module Devtools =

#if DEBUG
    let mutable private installed = false

    [<Fable.Core.Emit("globalThis.__RIPPLE_DEBUG__ && (globalThis.__RIPPLE_DEBUG__.source = $0)")>]
    let private setSource (source: int -> Fable.Core.JS.Promise<string>) : unit =
        Fable.Core.Util.jsNative

    /// `__RIPPLE_DEBUG__.source(id)`: where node `id` was created, in the F# source.
    let private exposeSource () =
        setSource (fun id ->
            match Debug.node id with
            | Some n when n.Location <> "" -> Page.sourceText n.Location n.Site
            | Some n -> Fable.Core.JS.Constructors.Promise.resolve n.Site
            | None -> Fable.Core.JS.Constructors.Promise.resolve null
        )

    let private resolveLocations () =
        Debug.resolveLocations <- Page.resolveAll
        Debug.sourceNow <- Panel.sourceOf
        Debug.whenNamesReady <- fun reply -> Debug.mute (fun () -> Panel.whenNamed reply)

    let private mountPanel () =
        Debug.mute (fun () ->
            Page.installStyle ()
            let host = Page.createElement "div"
            host.id <- "ripple-devtools"
            Glutinum.Web.Exports.document.body.appendChild host |> ignore

            let state = Panel.create ()
            let mutable scheduled = false
            let mutable collectedPending = false

            Fable.Ripple.Internal.Diagnostics.onCollected <-
                fun () ->
                    if not collectedPending then
                        collectedPending <- true

                        Page.animationFrame (fun () ->
                            collectedPending <- false

                            Debug.mute (fun () ->
                                state.Collected.Value <- state.Collected.Value + 1
                            )
                        )

            let toFlash = ResizeArray<int>()

            Debug.onUpdate (fun update ->
                Panel.resolveUpdate update

                if state.Flash.Peek() && not update.IsMount && toFlash.Count < 2000 then
                    for step in update.Steps do
                        if step.Kind = DebugStepKind.Run then
                            toFlash.Add step.NodeId

                if not scheduled then
                    scheduled <- true

                    Page.animationFrame (fun () ->
                        scheduled <- false
                        Panel.nameSoon ()

                        if toFlash.Count > 0 then
                            toFlash
                            |> Seq.distinct
                            |> Seq.choose Debug.brief
                            |> Seq.filter (fun b -> not (isNull b.Binding))
                            |> Seq.map (fun b -> b.Target)
                            |> Seq.distinct
                            |> Page.flash

                            toFlash.Clear()

                        if state.Follow.Peek() then
                            state.Tick.Value <- state.Tick.Value + 1
                        else
                            Page.keepSelectedRow (fun () ->
                                state.Tick.Value <- state.Tick.Value + 1
                            )
                    )
            )
            |> ignore

            let mutable wasRecording = Debug.isRecording ()
            let mutable missedBefore = Debug.missedWrites ()

            Signal.effect (fun () ->
                let paused = not state.Recording.Value
                let on = not paused && (state.Open.Value || state.Background.Value)
                Debug.setRecording on

                Fable.Ripple.Internal.Diagnostics.offMessage <-
                    if paused then
                        "[ripple] recording is paused: press Recording in the devtools panel to resume"
                    else
                        "[ripple] recording is off: open the devtools panel, or turn on While closed"

                if on && not wasRecording then
                    let missed = Debug.missedWrites () - missedBefore

                    if missed > 0 then
                        Signal.untracked (fun () ->
                            let after =
                                match Debug.updates () with
                                | [||] -> -1
                                | all -> all.[all.Length - 1].Id

                            state.Gaps.Value <-
                                match state.Gaps.Value with
                                | (last, writes) :: older when last = after ->
                                    (after, writes + missed) :: older
                                | gaps -> (after, missed) :: gaps

                            state.Tick.Value <- state.Tick.Value + 1
                        )
                elif not on && wasRecording then
                    missedBefore <- Debug.missedWrites ()

                wasRecording <- on
            )
            |> ignore

            Page.persistFlag "rdt-open" state.Open
            Page.persistFlag "rdt-flash" state.Flash
            Page.persistFlag "rdt-background" state.Background
            Page.persistFlag "rdt-dock" state.Dock

            Signal.effect (fun () ->
                Page.dock (
                    if state.Open.Value && state.Dock.Value then
                        state.Height.Value
                    else
                        0.0
                )
            )
            |> ignore

            Signal.effect (fun () ->
                let theme = Panel.Theme.attribute state.Theme.Value
                host.setAttribute ("data-theme", theme)
                Page.save "rdt-theme" theme
            )
            |> ignore

            Page.listenCapture
                "keydown"
                (fun event ->
                    if Page.altShift event && Page.eventCode event = "KeyD" then
                        Page.swallow event
                        state.Open.Value <- not state.Open.Value
                )

            Html.mount "ripple-devtools" (Panel.view state) |> ignore
            Panel.nameSoon ()
        )

#endif

    /// Enable `Debug` and add the devtools panel to the page. Call it first thing in
    /// the entry module. Does nothing in a Release build. Alt+Shift+D opens and closes the panel.
    let install () =
#if DEBUG
        if not installed then
            installed <- true
            Debug.setRecording (Page.loadFlag "rdt-open" || Page.loadFlag "rdt-background")
            Debug.enable ()
            Debug.exposeGlobal ()
            exposeSource ()
            resolveLocations ()

            if
                Glutinum.Web.Exports.document.readyState = Glutinum.Web.DocumentReadyState.loading
            then
                Page.onReady mountPanel
            else
                mountPanel ()
#else
        ()
#endif
