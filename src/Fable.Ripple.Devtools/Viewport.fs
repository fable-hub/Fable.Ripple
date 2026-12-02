module internal Fable.Ripple.Devtools.Viewport

open Fable.Core.JsInterop
open Glutinum.Web
open type Glutinum.Web.Exports
open Fable.Ripple

type View =
    {
        mutable X: float
        mutable Y: float
        Scale: Var<float>
        mutable Auto: bool
        /// The node the view was last centred on, so a rebuild keeps the user's pan.
        mutable CentredOn: int
    }

let create () =
    {
        X = 0.0
        Y = 0.0
        Scale = Var.create 1.0
        Auto = true
        CentredOn = -1
    }

let private minScale = 0.2
let private maxScale = 2.0
let private clampScale (k: float) = max minScale (min maxScale k)

type Surface(view: View, width: float, height: float, focus: (int * float * float) option) =
    let mutable container: HTMLElement = null
    let mutable content: HTMLElement = null
    let mutable observer: ResizeObserver = Unchecked.defaultof<_>
    let mutable placed = false

    let apply () =
        if not (isNull content) then
            content.style.transform <-
                sprintf "translate(%.1fpx, %.1fpx) scale(%.3f)" view.X view.Y (view.Scale.Peek())

    let place () =
        if not (isNull container) then
            let vw = container.clientWidth
            let vh = container.clientHeight

            if view.Auto then
                // The zoom bar sits over the bottom right corner.
                let vh = max 1.0 (vh - 44.0)
                let k = clampScale (min 1.0 (min (vw / width) (vh / height)))
                view.Scale.Value <- k

                if k < 1.0 then
                    view.X <- max 0.0 ((vw - width * k) / 2.0)
                    view.Y <- max 0.0 ((vh - height * k) / 2.0)
                else
                    view.X <- 0.0
                    view.Y <- 0.0
            else
                match focus with
                | Some(id, fx, fy) when id <> view.CentredOn ->
                    let k = view.Scale.Peek()
                    view.X <- vw / 2.0 - fx * k
                    view.Y <- vh / 2.0 - fy * k
                    view.CentredOn <- id
                | _ -> ()

            apply ()

    let zoomAt (factor: float) (cx: float) (cy: float) =
        let k = view.Scale.Peek()
        let next = clampScale (k * factor)
        view.X <- cx - (cx - view.X) * next / k
        view.Y <- cy - (cy - view.Y) * next / k
        view.Auto <- false
        view.Scale.Value <- next
        apply ()

    let panBy (dx: float) (dy: float) =
        view.X <- view.X + dx
        view.Y <- view.Y + dy
        view.Auto <- false
        apply ()

    let onWheel (event: Event) =
        let wheel = unbox<WheelEvent> event
        event.preventDefault ()

        if wheel.ctrlKey || wheel.metaKey then
            let rect = container.getBoundingClientRect ()
            let delta = max -100.0 (min 100.0 wheel.deltaY)
            zoomAt (exp (-delta * 0.002)) (wheel.clientX - rect.left) (wheel.clientY - rect.top)
        else
            panBy -wheel.deltaX -wheel.deltaY

    let mutable dragging = false
    let mutable lastX = 0.0
    let mutable lastY = 0.0

    let onPointerDown (event: Event) =
        let pointer = unbox<PointerEvent> event
        let target = unbox<Element> event.target

        if pointer.button = 0.0 && (target.closest ".rdt-box, .rdt-zoom").IsNone then
            dragging <- true
            lastX <- pointer.clientX
            lastY <- pointer.clientY
            container.setPointerCapture pointer.pointerId
            container.classList.add "rdt-grabbing"

    let onPointerMove (event: Event) =
        if dragging then
            let pointer = unbox<PointerEvent> event
            panBy (pointer.clientX - lastX) (pointer.clientY - lastY)
            lastX <- pointer.clientX
            lastY <- pointer.clientY

    let onPointerUp (event: Event) =
        if dragging then
            dragging <- false
            container.releasePointerCapture (unbox<PointerEvent> event).pointerId
            container.classList.remove "rdt-grabbing"

    member _.Container(element: HTMLElement) =
        container <- element

        container.addEventListener (
            "wheel",
            onWheel,
            unbox<AddEventListenerOptions> (createObj [ "passive" ==> false ])
        )

        container.addEventListener ("pointerdown", onPointerDown)
        container.addEventListener ("pointermove", onPointerMove)
        container.addEventListener ("pointerup", onPointerUp)
        container.addEventListener ("pointercancel", onPointerUp)

        observer <-
            ResizeObserver.Create(fun _ _ ->
                if view.Auto || not placed then
                    placed <- true
                    place ()
            )

        observer.observe container

    member _.Content(element: HTMLElement) =
        content <- element
        apply ()

    member _.ZoomBy(factor: float) =
        if not (isNull container) then
            zoomAt factor (container.clientWidth / 2.0) (container.clientHeight / 2.0)

    member _.Reset() =
        view.Auto <- false
        view.X <- 0.0
        view.Y <- 0.0
        view.Scale.Value <- 1.0
        apply ()

    member _.Fit() =
        view.Auto <- true
        place ()

    member _.Dispose() =
        if not (isNull (box observer)) then
            observer.disconnect ()
