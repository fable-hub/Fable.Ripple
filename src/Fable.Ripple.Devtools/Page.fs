module internal Fable.Ripple.Devtools.Page

open Fable.Core
open Fable.Core.JsInterop
open Glutinum.Web
open type Glutinum.Web.Exports
open Fable.Ripple

let private asNode (value: obj) = unbox<Node> value

let private elementOf (node: Node) : Element =
    if isNull node then
        null
    elif node.nodeType = Exports.Node.ELEMENT_NODE then
        unbox node
    else
        match node.parentElement with
        | Some parent -> parent :> Element
        | None -> null

let createElement (tag: string) : HTMLElement = document.createElement tag

let private setStyle (element: HTMLElement) (css: string) = element.style.cssText <- css

let insideDevtools (target: obj) : bool =
    let element = elementOf (asNode target)

    not (isNull element)
    && (element.closest "#ripple-devtools, #rdt-overlay").IsSome

let private rectOf (node: Node) : DOMRect =
    if node.nodeType = Exports.Node.ELEMENT_NODE then
        (unbox<Element> node).getBoundingClientRect ()
    else
        let range = document.createRange ()
        range.selectNodeContents node
        let rect = range.getBoundingClientRect ()

        if rect.width > 0.0 || rect.height > 0.0 then
            rect
        else
            match node.parentElement with
            | Some parent -> parent.getBoundingClientRect ()
            | None -> null

let listenCapture (name: string) (handler: Event -> unit) =
    window.addEventListener (name, handler, true)

let unlistenCapture (name: string) (handler: Event -> unit) =
    window.removeEventListener (name, handler, true)

let eventTarget (event: Event) : obj = box event.target

let eventKey (event: Event) : string = (unbox<KeyboardEvent> event).key

let eventCode (event: Event) : string = (unbox<KeyboardEvent> event).code

let altShift (event: Event) : bool =
    let key = unbox<KeyboardEvent> event
    key.altKey && key.shiftKey

let swallow (event: Event) =
    event.preventDefault ()
    event.stopPropagation ()

let clientY (event: Event) : float = (unbox<MouseEvent> event).clientY

let stopPropagation (event: obj) = event?stopPropagation ()

let later (ms: int) (fn: unit -> unit) : float =
    Exports.setTimeout (System.Action(fn), float ms) |> unbox<float>

let cancelLater (handle: float) =
    if handle >= 0.0 then
        Exports.clearTimeout (Some handle)

let innerHeight () : float = window.innerHeight

let animationFrame (fn: unit -> unit) =
    requestAnimationFrame (fun _ -> fn ()) |> ignore

let every (fn: unit -> unit) (ms: int) : float =
    Exports.setInterval (System.Action fn, float ms)

let stopEvery (handle: float) = Exports.clearInterval (Some handle)

let scrollTo (target: obj) =
    let element = elementOf (asNode target)

    if not (isNull element) then
        element.scrollIntoView (
            unbox<ScrollIntoViewOptions> (
                createObj
                    [
                        "block" ==> "center"
                        "behavior" ==> "smooth"
                    ]
            )
        )

let load (key: string) : string =
    try
        localStorage.getItem key |> Option.toObj
    with _ ->
        null

let save (key: string) (value: string) =
    try
        localStorage.setItem (key, value)
    with _ ->
        ()

let loadFlag (key: string) = load key = "1"

let persistFlag (key: string) (flag: Var<bool>) =
    Signal.subscribe
        (fun on ->
            save
                key
                (if on then
                     "1"
                 else
                     "0")
        )
        flag
    |> ignore

let onReady (fn: unit -> unit) =
    document.addEventListener ("DOMContentLoaded", (fun _ -> fn ()))

[<Import("resolveSource", "./sourceMap.js")>]
let private resolveSourceJs (location: string) : JS.Promise<obj> = jsNative

[<Import("openInEditor", "./sourceMap.js")>]
let openInEditor (path: string) (line: int) (column: int) : unit = jsNative

type SourceLocation =
    {
        File: string
        Line: int
        Column: int
        Path: string
        /// The variable the node was bound to, read from the generated code. Null when none.
        Name: string
    }

let resolveSource (location: string) (onResolved: SourceLocation -> unit) =
    if location <> "" then
        (resolveSourceJs location)
            .``then`` (fun (result: obj) ->
                if not (isNull result) then
                    onResolved
                        {
                            File = result?file
                            Line = result?line
                            Column = result?column
                            Path = result?path
                            Name = result?name
                        }
            )
        |> ignore

/// `resolveSource`, also calling back with None when `location` has no source map.
let resolveSourceOption (location: string) (onDone: SourceLocation option -> unit) =
    (resolveSourceJs location)
        .``then`` (fun (result: obj) ->
            onDone (
                if isNull result then
                    None
                else
                    Some
                        {
                            File = result?file
                            Line = result?line
                            Column = result?column
                            Path = result?path
                            Name = result?name
                        }
            )
        )
    |> ignore

[<Emit("Promise.all($0).then($1)")>]
let private whenAll (promises: JS.Promise<string>[]) (fn: string[] -> unit) : unit = jsNative

let resolveAll (locations: string[]) (reply: string[] -> unit) =
    whenAll
        (locations
         |> Array.map (fun location ->
             (resolveSourceJs location)
                 .``then`` (fun (result: obj) ->
                     if isNull result then
                         location
                     else
                         string result?file + ":" + string result?line
                 )
         ))
        reply

/// `File.fs:line` of `location`, or `fallback` when it has no source map.
let sourceText (location: string) (fallback: string) : JS.Promise<string> =
    (resolveSourceJs location)
        .``then`` (fun (result: obj) ->
            if isNull result then
                fallback
            else
                string result?file + ":" + string result?line
        )

let mutable private overlay: HTMLElement = null

let private layer () =
    if isNull overlay then
        overlay <- createElement "div"
        overlay.id <- "rdt-overlay"
        document.body.appendChild overlay |> ignore

    overlay

let hide () =
    if not (isNull overlay) then
        overlay.replaceChildren ()

// All rects are read before any box is inserted, so the page lays out once.
let private rectsOf (limit: int) (keep: obj -> bool) (targets: obj seq) =
    let rects = ResizeArray<DOMRect>()

    for target in Seq.truncate limit targets do
        let node = asNode target

        if not (isNull node) && node.isConnected && keep target then
            let rect = rectOf node

            if not (isNull rect) && (rect.width > 0.0 || rect.height > 0.0) then
                rects.Add rect

    rects

let private boxAt (className: string) (rect: DOMRect) =
    let box = createElement "div"
    box.className <- className

    setStyle
        box
        (sprintf
            "left:%.1fpx;top:%.1fpx;width:%.1fpx;height:%.1fpx"
            rect.left
            rect.top
            rect.width
            rect.height)

    box

let highlight (targets: obj seq) (label: string) =
    let root = layer ()
    let rects = rectsOf 400 (fun _ -> true) targets
    let fragment = document.createDocumentFragment ()

    for rect in rects do
        fragment.appendChild (boxAt "rdt-hl" rect) |> ignore

    if rects.Count > 0 && label <> "" then
        let rect = rects.[0]
        let tag = createElement "div"
        tag.className <- "rdt-hl-label"
        tag.textContent <- label
        setStyle tag (sprintf "left:%.1fpx;top:%.1fpx" rect.left (max 0.0 (rect.top - 20.0)))
        fragment.appendChild tag |> ignore

    root.replaceChildren ()
    root.appendChild fragment |> ignore

let mutable private flashLayer: HTMLElement = null

let flash (targets: obj seq) =
    if isNull flashLayer then
        flashLayer <- createElement "div"
        flashLayer.id <- "rdt-flash"
        document.body.appendChild flashLayer |> ignore

    let rects = rectsOf 300 (fun target -> not (insideDevtools target)) targets

    if rects.Count > 0 then
        let batch = createElement "div"

        for rect in rects do
            batch.appendChild (boxAt "rdt-flash-box" rect) |> ignore

        flashLayer.appendChild batch |> ignore
        Exports.setTimeout (System.Action(fun () -> batch.remove ()), 700.0) |> ignore

/// One outline around all of `targets`: the part of the page a scope renders.
let highlightRange (targets: obj seq) (label: string) =
    let rects = rectsOf 400 (fun _ -> true) targets
    let root = layer ()
    root.replaceChildren ()

    if rects.Count > 0 then
        let left = rects |> Seq.map (fun r -> r.left) |> Seq.min
        let top = rects |> Seq.map (fun r -> r.top) |> Seq.min
        let right = rects |> Seq.map (fun r -> r.right) |> Seq.max
        let bottom = rects |> Seq.map (fun r -> r.bottom) |> Seq.max
        let box = createElement "div"
        box.className <- "rdt-hl"

        setStyle
            box
            (sprintf
                "left:%.1fpx;top:%.1fpx;width:%.1fpx;height:%.1fpx"
                left
                top
                (right - left)
                (bottom - top))

        root.appendChild box |> ignore

        if label <> "" then
            let tag = createElement "div"
            tag.className <- "rdt-hl-label"
            tag.textContent <- label
            setStyle tag (sprintf "left:%.1fpx;top:%.1fpx" left (max 0.0 (top - 20.0)))
            root.appendChild tag |> ignore

/// Scroll the row of scope `id` into view once it is rendered.
let revealScope (id: int) =
    animationFrame (fun () ->
        match document.querySelector (sprintf "#ripple-devtools [data-scope=\"%d\"]" id) with
        | Some row -> row?scrollIntoView (createObj [ "block" ==> "nearest" ])
        | None -> ()
    )

let revealOwnerNode (id: int) =
    if id >= 0 then
        // The scope rows are scrolled into view on the first frame.
        animationFrame (fun () ->
            animationFrame (fun () ->
                match
                    document.querySelector (
                        sprintf "#ripple-devtools [data-owner-node=\"%d\"]" id
                    )
                with
                | Some row -> row?scrollIntoView (createObj [ "block" ==> "nearest" ])
                | None -> ()
            )
        )

// `scrollTop` rounds: the fraction it dropped is added to the next correction.
let mutable private scrollCarry = 0.0

let keepSelectedRow (fn: unit -> unit) =
    match document.querySelector "#ripple-devtools .rdt-list .rdt-selected" with
    | Some row ->
        let before = row.getBoundingClientRect().top
        fn ()

        if row.isConnected then
            let delta = row.getBoundingClientRect().top - before

            if delta <> 0.0 then
                match row.closest ".rdt-scroll" with
                | Some list ->
                    let wanted = list.scrollTop + delta + scrollCarry
                    list.scrollTop <- wanted
                    scrollCarry <- wanted - list.scrollTop
                | None -> ()
    | None -> fn ()

let focusSoon (element: HTMLElement) =
    animationFrame (fun () ->
        if element.isConnected then
            element.focus ()
    )

/// The focused element is the page itself: nothing in the panel kept the focus.
let focusIsLost () =
    let active: obj = document?activeElement
    isNull active || obj.ReferenceEquals(active, document.body)

let closest (target: obj) (selector: string) : obj =
    let element = elementOf (asNode target)

    if isNull element then
        null
    else
        match element.closest selector with
        | Some found -> box found
        | None -> null

let dataOf (element: obj) (name: string) : string =
    if isNull element then
        null
    else
        (unbox<Element> element).getAttribute name |> Option.toObj

let click (element: obj) = (unbox<HTMLElement> element).click ()

/// Move the focus within the `.rdt-item`s of `list`. Returns false when it did not move.
let moveFocus (list: obj) (key: string) : bool =
    if isNull list then
        false
    else
        let items: HTMLElement[] =
            JS.Constructors.Array.from (
                unbox<seq<HTMLElement>> ((unbox<Element> list).querySelectorAll ".rdt-item")
            )

        let active: obj = document?activeElement

        let current =
            items |> Array.tryFindIndex (fun item -> obj.ReferenceEquals(item, active))

        let next =
            match key, current with
            | "ArrowDown", Some i -> i + 1
            | "ArrowDown", None -> 0
            | "ArrowUp", Some i -> i - 1
            | "ArrowUp", None -> items.Length - 1
            | "Home", _ -> 0
            | "End", _ -> items.Length - 1
            | _ -> -1

        if next >= 0 && next < items.Length then
            items.[next].focus ()
            items.[next]?scrollIntoView (createObj [ "block" ==> "nearest" ])
            true
        else
            false

let focusById (id: string) =
    let element: obj = document?getElementById (id)

    if not (isNull element) then
        element?focus ()

let mutable private returnTo: obj = null

/// Remember the page element that has the focus, to give it back when the panel closes.
let rememberFocus () =
    let active: obj = document?activeElement

    returnTo <-
        if
            isNull active
            || obj.ReferenceEquals(active, document.body)
            || insideDevtools active
        then
            null
        else
            active

/// Focus the element remembered when the panel opened. False when there is none.
let restoreFocus () =
    let target = returnTo
    returnTo <- null

    if not (isNull target) && unbox<bool> target?isConnected then
        target?focus ()
        true
    else
        false

let focusPick () =
    animationFrame (fun () ->
        match document.querySelector "#rdt-pick button" with
        | Some button -> button?focus ()
        | None -> ()
    )

/// Focus the tree item that owns the group `item` is in.
let focusParentTreeItem (item: obj) =
    let group: obj = item?parentElement?closest ("[role=\"group\"]")

    if not (isNull group) then
        let parent: obj = group?previousElementSibling

        if not (isNull parent) then
            parent?focus ()

/// The node id of the focused devtools graph box, or null.
let focusedBox () : string =
    let active: obj = document?activeElement

    if
        isNull active
        || isNull active?classList
        || not (active?classList?contains ("rdt-box"))
    then
        null
    else
        active?getAttribute ("data-node")

let focusScope (scopeId: int) =
    let found: obj =
        document?querySelector ("#ripple-devtools [data-scope=\"" + string scopeId + "\"]")

    if not (isNull found) then
        found?focus ()

/// Clicks the first element matching `selector` inside `element`. Returns false when none.
let clickInside (element: obj) (selector: string) : bool =
    let found: obj = element?querySelector (selector)

    if isNull found then
        false
    else
        found?click ()
        true

let focusBox (nodeId: string) =
    let found: obj = document?querySelector (".rdt-box[data-node=\"" + nodeId + "\"]")

    if not (isNull found) then
        found?focus ()

// The page's own inline padding-bottom, saved while docked. Null when not docked.
let mutable private pagePadding: string = null

/// Reserve `height` pixels at the bottom of the page, or give them back with 0.
let dock (height: float) =
    let style = document.documentElement?style

    if height > 0.0 then
        if isNull pagePadding then
            pagePadding <- string style?paddingBottom

        style?paddingBottom <-
            if pagePadding = "" then
                sprintf "%.0fpx" height
            else
                sprintf "calc(%s + %.0fpx)" pagePadding height
    elif not (isNull pagePadding) then
        style?paddingBottom <- pagePadding
        pagePadding <- null

let targetsOf (ids: int seq) =
    ids
    |> Seq.truncate 400
    |> Seq.choose (fun id ->
        match Debug.brief id with
        | Some b when not (isNull b.Target) -> Some b.Target
        | _ -> None
    )
    |> Seq.distinct
    |> Seq.toArray

let private bindingsAt (element: Element) : int[] =
    let texts =
        JS.Constructors.Array.from (unbox<seq<Node>> element.childNodes)
        |> Seq.filter (fun (n: Node) -> n.nodeType = Exports.Node.TEXT_NODE)
        |> Seq.collect (box >> Debug.nodesAt)
        |> Seq.toArray

    Array.append (Debug.nodesAt element) texts

let rec private nearestAbove (element: Element option) : obj * int[] =
    match element with
    | None -> null, [||]
    | Some element ->
        let ids = bindingsAt element

        if ids.Length > 0 then
            box element, ids
        else
            nearestAbove (element.parentElement |> Option.map (fun p -> p :> Element))

let nearestBindings (target: obj) : obj * int[] =
    let node = asNode target

    if isNull node || node.nodeType <> Exports.Node.ELEMENT_NODE then
        null, [||]
    else
        let element = unbox<Element> node
        let own = bindingsAt element

        if own.Length > 0 then
            target, own
        else
            let descendants: seq<Element> = unbox (element.querySelectorAll "*")

            match
                JS.Constructors.Array.from descendants
                |> Seq.truncate 60
                |> Seq.tryFind (fun (d: Element) -> (bindingsAt d).Length > 0)
            with
            | Some inner -> box inner, bindingsAt inner
            | None -> nearestAbove (element.parentElement |> Option.map (fun p -> p :> Element))

let css =
    """
#ripple-devtools {
  --bg: #16181d;
  --bg-head: #1b1e24;
  --bg-input: #0f1115;
  --bg-hover: #1d2129;
  --bg-btn: #242832;
  --bg-selected: #23324a;
  --bg-tab: #2a3140;
  --line-tab: #3b4558;
  --line-strong: #343a46;
  --line: #2a2e37;
  --line-soft: #20242c;
  --fg: #d7dae0;
  --fg-strong: #fff;
  --fg-title: #e6e9ef;
  --fg-2: #aab1bd;
  --fg-3: #9aa1ad;
  --fg-4: #a3aab6;
  --grid: #252a33;
  --bg-zoom: #1a1d23;
  --box: #1f232b;
  --box-hover: #6b7a90;
  --edge: #4b5363;
  --chain: #2f3542;
  --accent: #4ea1ff;
  --link: #79b8ff;
  --warn: #f0b37e;
  --write: #f0883e;
  --trigger-bg: #2b2118;
  --trigger-hover: #33271b;
  --trigger-on: #4a3520;
  --trigger-line: #3b2b1a;
  --trigger-border: #6b4524;
  --written-bg: #172338;
  --written-border: #2f5b94;
  --changed-bg: #15291b;
  --changed-border: #2f7a43;
  --cutoff-bg: #2a2414;
  --cutoff-border: #b5892a;
  --cutoff-fg: #d6b25e;
  --effect-bg: #241d33;
  --effect-border: #5f478f;
  --error-bg: #331a1a;
  --error-border: #a33;
  --live: #8fd18f;
  --recent-bg: #10282b;
  --recent-border: #2a8a95;
  --recent: #4fc1cc;
  --rec: #ff6b6b;
  --on-accent: #16181d;
  --shadow: rgba(0,0,0,.35);
}
#ripple-devtools[data-theme=light] {
  --bg: #ffffff;
  --bg-head: #f6f7f9;
  --bg-input: #ffffff;
  --bg-hover: #f2f4f7;
  --bg-btn: #eceef2;
  --bg-selected: #dce9fc;
  --bg-tab: #e4e8ef;
  --line-tab: #c8d0dc;
  --line-strong: #d0d5dd;
  --line: #e2e5ea;
  --line-soft: #eef0f3;
  --fg: #24292f;
  --fg-strong: #0b0d12;
  --fg-title: #1f2328;
  --fg-2: #4b5563;
  --fg-3: #57606a;
  --fg-4: #57606a;
  --grid: #dde1e7;
  --bg-zoom: #ffffff;
  --box: #ffffff;
  --box-hover: #8a96a8;
  --edge: #9aa3b0;
  --chain: #d0d5dd;
  --accent: #0969da;
  --link: #0969da;
  --warn: #9a4c00;
  --write: #d9661a;
  --trigger-bg: #fff4e5;
  --trigger-hover: #ffecd1;
  --trigger-on: #ffdfb3;
  --trigger-line: #f1d3a6;
  --trigger-border: #e0a25e;
  --written-bg: #eaf2fd;
  --written-border: #6f9fe0;
  --changed-bg: #e8f6ec;
  --changed-border: #5aa96f;
  --cutoff-bg: #fbf4dc;
  --cutoff-border: #c49524;
  --cutoff-fg: #8a6400;
  --effect-bg: #f2ecfb;
  --effect-border: #a888dd;
  --error-bg: #fde8e8;
  --error-border: #d33;
  --live: #2da44e;
  --recent-bg: #e6f6f8;
  --recent-border: #3aa4b0;
  --recent: #1b8a96;
  --rec: #d1242f;
  --on-accent: #ffffff;
  --shadow: rgba(15,23,42,.15);
}
@media (prefers-color-scheme: light) {
#ripple-devtools[data-theme=system] {
  --bg: #ffffff;
  --bg-head: #f6f7f9;
  --bg-input: #ffffff;
  --bg-hover: #f2f4f7;
  --bg-btn: #eceef2;
  --bg-selected: #dce9fc;
  --bg-tab: #e4e8ef;
  --line-tab: #c8d0dc;
  --line-strong: #d0d5dd;
  --line: #e2e5ea;
  --line-soft: #eef0f3;
  --fg: #24292f;
  --fg-strong: #0b0d12;
  --fg-title: #1f2328;
  --fg-2: #4b5563;
  --fg-3: #57606a;
  --fg-4: #57606a;
  --grid: #dde1e7;
  --bg-zoom: #ffffff;
  --box: #ffffff;
  --box-hover: #8a96a8;
  --edge: #9aa3b0;
  --chain: #d0d5dd;
  --accent: #0969da;
  --link: #0969da;
  --warn: #9a4c00;
  --write: #d9661a;
  --trigger-bg: #fff4e5;
  --trigger-hover: #ffecd1;
  --trigger-on: #ffdfb3;
  --trigger-line: #f1d3a6;
  --trigger-border: #e0a25e;
  --written-bg: #eaf2fd;
  --written-border: #6f9fe0;
  --changed-bg: #e8f6ec;
  --changed-border: #5aa96f;
  --cutoff-bg: #fbf4dc;
  --cutoff-border: #c49524;
  --cutoff-fg: #8a6400;
  --effect-bg: #f2ecfb;
  --effect-border: #a888dd;
  --error-bg: #fde8e8;
  --error-border: #d33;
  --live: #2da44e;
  --recent-bg: #e6f6f8;
  --recent-border: #3aa4b0;
  --recent: #1b8a96;
  --rec: #d1242f;
  --on-accent: #ffffff;
  --shadow: rgba(15,23,42,.15);
}
}
#ripple-devtools-launcher { position: fixed; left: 50%; bottom: 10px; transform: translateX(-50%); z-index: 2147483000; font: 600 12px/1 system-ui, sans-serif;
  background: var(--bg); color: var(--fg); border: 1px solid var(--line-strong); border-radius: 999px; padding: 6px 14px; cursor: pointer;
  box-shadow: 0 4px 16px var(--shadow); }
#ripple-devtools-launcher:focus-visible, .rdt-panel :focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }
.rdt-panel:focus { outline: none; }
#ripple-devtools-launcher:hover { border-color: var(--accent); }
#ripple-devtools { position: fixed; left: 0; right: 0; bottom: 0; z-index: 2147483000; }
.rdt-panel { position: absolute; left: 0; right: 0; bottom: 0; display: flex; flex-direction: column; background: var(--bg); color: var(--fg);
  font: 12px/1.4 system-ui, -apple-system, Segoe UI, sans-serif; border-top: 1px solid var(--line-strong); box-shadow: 0 -8px 24px var(--shadow); }
.rdt-panel * { box-sizing: border-box; }
.rdt-resize { position: absolute; top: -4px; left: 0; right: 0; height: 8px; cursor: ns-resize; }
.rdt-resize:focus-visible { background: var(--accent); outline: none; }
.rdt-tabs { display: flex; gap: 4px; }
.rdt-paused { padding: 5px 10px; color: var(--rec); border-bottom: 1px solid var(--line); font-size: 11px; font-weight: 600; }
.rdt-header { display: flex; align-items: center; gap: 4px; padding: 6px 10px; border-bottom: 1px solid var(--line); background: var(--bg-head); flex: none; }
.rdt-logo { font-weight: 700; margin-right: 10px; color: var(--fg-strong); letter-spacing: .2px; }
.rdt-logo b { color: var(--accent); }
.rdt-tab, .rdt-btn { background: transparent; color: var(--fg-2); border: 1px solid transparent; border-radius: 6px; padding: 4px 10px; font: inherit; cursor: pointer; }
.rdt-tab:hover, .rdt-btn:hover { color: var(--fg-strong); background: var(--bg-btn); }
.rdt-tab.rdt-on { color: var(--fg-strong); background: var(--bg-tab); border-color: var(--line-tab); }
.rdt-btn.rdt-on { color: var(--on-accent); background: var(--accent); }
.rdt-btn.rdt-rec { color: var(--rec); }
.rdt-spacer { flex: 1; }
.rdt-stats { color: var(--fg-3); margin-right: 8px; font-variant-numeric: tabular-nums; }
.rdt-body { flex: 1; display: flex; min-height: 0; }
.rdt-tabpanel { flex: 1; display: flex; flex-direction: column; min-height: 0; }
.rdt-side { width: 280px; flex: none; border-right: 1px solid var(--line); display: flex; flex-direction: column; min-height: 0; }
.rdt-side-tools { display: flex; gap: 6px; align-items: center; padding: 6px 8px; border-bottom: 1px solid var(--line); color: var(--fg-3); }
.rdt-side-tools input[type=text] { flex: 1; background: var(--bg-input); border: 1px solid var(--line); color: var(--fg); border-radius: 5px; padding: 4px 6px; font: inherit; }
.rdt-scroll { overflow: auto; flex: 1; min-height: 0; }
.rdt-update { padding: 6px 10px; border-bottom: 1px solid var(--line-soft); cursor: pointer; }
.rdt-update:hover { background: var(--bg-hover); }
.rdt-update.rdt-selected { background: var(--bg-selected); }
.rdt-update-title { display: flex; gap: 6px; white-space: nowrap; overflow: hidden; }
.rdt-task { padding: 5px 10px; background: var(--trigger-bg); color: var(--warn); border-bottom: 1px solid var(--trigger-line); cursor: pointer; font-size: 11px; font-weight: 600; }
.rdt-task:hover { background: var(--trigger-hover); }
.rdt-task.rdt-selected { background: var(--trigger-on); }
.rdt-update-id { color: var(--fg-4); font-variant-numeric: tabular-nums; }
.rdt-update-trigger { color: var(--warn); overflow: hidden; text-overflow: ellipsis; }
.rdt-trig { display: inline-flex; max-width: 100%; min-width: 0; vertical-align: bottom; }
.rdt-trig-what { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 10ch; flex: 0 1 auto; }
.rdt-trig-where { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; flex: 0 1000 auto; }
.rdt-status-0 .rdt-trig { flex-direction: column; }
.rdt-status-0 .rdt-trig-what, .rdt-status-0 .rdt-trig-where { flex: none; }
.rdt-update.rdt-build .rdt-update-trigger { color: var(--fg-3); }
.rdt-update-meta { color: var(--fg-3); font-size: 11px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rdt-main { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.rdt-main-head { display: flex; align-items: center; gap: 10px; padding: 6px 10px; border-bottom: 1px solid var(--line); flex: none; flex-wrap: wrap; }
.rdt-main-title { font-weight: 600; color: var(--fg-strong); }
.rdt-main-sub { color: var(--fg-3); }
.rdt-replay { display: flex; align-items: center; gap: 6px; margin-left: auto; color: var(--fg-3); }
.rdt-replay input { width: 160px; }
.rdt-legend { display: flex; gap: 10px; color: var(--fg-3); font-size: 11px; flex-wrap: wrap; }
.rdt-legend i { display: inline-block; width: 12px; height: 12px; border-radius: 3px; margin-right: 4px; vertical-align: -2px; border: 1px solid; }
.rdt-legend i.rdt-leg-edge { width: 18px; height: 0; border: 0; border-top: 2px solid var(--edge); border-radius: 0; vertical-align: 3px; }
.rdt-legend i.rdt-leg-trigger { border-top: 2px dotted var(--write); }
.rdt-legend i.rdt-leg-effect-write { border-top: 2px dashed var(--write); }
.rdt-legend i.rdt-leg-built { border-top: 2px dotted var(--edge); }
.rdt-legend i.rdt-leg-recent { background: var(--recent-bg); border-color: var(--recent-border); }
.rdt-empty { padding: 24px; color: var(--fg-3); }
.rdt-canvas-scroll { flex: 1; position: relative; overflow: hidden; min-height: 0; cursor: grab; touch-action: none; user-select: none; background-image: radial-gradient(var(--grid) 1px, transparent 1px); background-size: 18px 18px; }
.rdt-canvas-scroll.rdt-grabbing { cursor: grabbing; }
.rdt-canvas { position: relative; transform-origin: 0 0; }
.rdt-zoom { position: absolute; right: 10px; bottom: 10px; z-index: 1; display: flex; gap: 2px; padding: 2px; background: var(--bg-zoom); border: 1px solid var(--line); border-radius: 6px; }
.rdt-zoom-level { min-width: 52px; }
.rdt-edges { position: absolute; left: 0; top: 0; overflow: visible; }
.rdt-edge { fill: none; stroke: var(--edge); stroke-width: 1.5; transition: opacity .2s, stroke .2s; }
.rdt-edge.rdt-write { stroke: var(--write); stroke-dasharray: 5 4; }
.rdt-edge.rdt-trigger-edge { stroke: var(--write); stroke-dasharray: 2 3; }
.rdt-edge.rdt-built-edge { stroke-dasharray: 1 4; stroke-linecap: round; }
.rdt-edge.rdt-live { stroke: var(--recent); }
.rdt-box { position: absolute; width: 220px; height: 54px; padding: 5px 8px 5px 11px; border-radius: 8px; background: var(--box); border: 1px solid var(--line-strong);
  cursor: pointer; overflow: hidden; transition: opacity .2s, box-shadow .2s, transform .2s; }
.rdt-box::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: var(--k, var(--fg-4)); }
.rdt-box:hover { border-color: var(--box-hover); }
.rdt-box.rdt-selected { box-shadow: 0 0 0 2px var(--fg-strong); }
.rdt-box-title { color: var(--fg-title); font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rdt-box-detail { color: var(--fg-2); font: 11px/1.3 ui-monospace, SFMono-Regular, Menlo, monospace; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rdt-box-meta { color: var(--fg-3); font-size: 11px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rdt-kind-0 { --k: #4ea1ff; } .rdt-kind-1 { --k: #3fb950; } .rdt-kind-2 { --k: #b083f0; } .rdt-kind--1 { --k: #f0883e; }
.rdt-status-0 { background: var(--trigger-bg); border-color: var(--trigger-border); }
.rdt-status-1 { background: var(--written-bg); border-color: var(--written-border); }
.rdt-status-2 { background: var(--changed-bg); border-color: var(--changed-border); }
.rdt-status-3 { background: var(--cutoff-bg); border: 1px dashed var(--cutoff-border); }
.rdt-status-3 .rdt-box-detail { color: var(--cutoff-fg); }
.rdt-status-4 { background: var(--effect-bg); border-color: var(--effect-border); }
.rdt-status-6 { opacity: .75; }
.rdt-status-7 { background: var(--error-bg); border-color: var(--error-border); }
.rdt-status-8 { box-shadow: 0 0 0 2px var(--accent), 0 0 18px rgba(78,161,255,.45); }
.rdt-status-9 { background: transparent; border-style: dashed; color: var(--fg-3); }
.rdt-status-10 { background: var(--recent-bg); border-color: var(--recent-border); }
.rdt-faded { opacity: .12 !important; }
.rdt-current { box-shadow: 0 0 0 2px var(--warn), 0 0 20px rgba(240,179,126,.4) !important; }
.rdt-inspector { width: 360px; flex: none; border-left: 1px solid var(--line); overflow: auto; min-height: 0; }
.rdt-insp-head { padding: 10px 12px 8px; border-bottom: 1px solid var(--line); }
.rdt-insp-title { font-size: 14px; font-weight: 700; color: var(--fg-strong); word-break: break-all; }
.rdt-insp-site { color: var(--fg-3); font-size: 11px; margin-top: 2px; }
.rdt-badge { display: inline-block; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .5px; padding: 1px 6px; border-radius: 4px;
  margin-right: 6px; color: #16181d; background: var(--k); vertical-align: 2px; }
.rdt-section { padding: 8px 12px; border-bottom: 1px solid var(--line-soft); }
.rdt-section h4 { margin: 0 0 6px; font-size: 11px; text-transform: uppercase; letter-spacing: .6px; color: var(--fg-4); font-weight: 700; }
.rdt-kv { display: grid; grid-template-columns: 76px 1fr; gap: 3px 8px; align-items: baseline; }
.rdt-kv > span:nth-child(odd) { color: var(--fg-3); }
.rdt-mono { font: 11px/1.4 ui-monospace, SFMono-Regular, Menlo, monospace; word-break: break-all; }
.rdt-link { color: var(--link); cursor: pointer; }
.rdt-link:hover { text-decoration: underline; }
.rdt-stale { margin-left: 6px; padding: 1px 6px; border-radius: 4px; font: 11px system-ui; color: var(--fg-strong); border: 1px dashed var(--fg-2); }
.rdt-mini { background: var(--bg-btn); color: var(--fg-2); border: 0; border-radius: 4px; padding: 1px 6px; margin-left: 6px; font: 11px system-ui; cursor: pointer; }
.rdt-mini:hover { color: var(--fg-strong); }
.rdt-chain { position: relative; padding-left: 14px; }
.rdt-chain::before { content: ""; position: absolute; left: 4px; top: 6px; bottom: 6px; width: 2px; background: var(--chain); }
.rdt-chain-step { position: relative; padding: 3px 0; cursor: pointer; }
.rdt-chain-step::before { content: ""; position: absolute; left: -13px; top: 8px; width: 8px; height: 8px; border-radius: 50%; background: var(--k, var(--fg-4)); }
.rdt-chain-step:hover .rdt-chain-label { text-decoration: underline; }
.rdt-chain-label { color: var(--fg-title); }
.rdt-chain-detail { color: var(--fg-2); font: 11px/1.3 ui-monospace, SFMono-Regular, Menlo, monospace; word-break: break-all; }
.rdt-row { display: flex; gap: 8px; padding: 2px 0; cursor: pointer; align-items: baseline; min-width: 0; }
.rdt-row:hover .rdt-row-label { text-decoration: underline; }
.rdt-row-label { color: var(--fg-title); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 0 0 auto; max-width: 65%; }
.rdt-row-value { color: var(--fg-3); font: 11px ui-monospace, SFMono-Regular, Menlo, monospace; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1 1 0; min-width: 0; }
.rdt-row-id { color: var(--fg-4); font-size: 11px; flex: none; font-variant-numeric: tabular-nums; }
.rdt-chain-where { margin-left: 6px; font-family: system-ui, sans-serif; }
.rdt-gap { padding: 4px 10px; color: var(--fg-3); font-size: 11px; font-style: italic; border-bottom: 1px solid var(--line-soft); background: var(--bg-hover); }
.rdt-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--k); flex: none; align-self: center; }
.rdt-tree { padding: 6px 0; }
.rdt-scope-row { display: flex; gap: 6px; align-items: baseline; padding: 2px 10px; cursor: pointer; white-space: nowrap; }
.rdt-scope-row:hover { background: var(--bg-hover); }
.rdt-scope-row.rdt-selected { background: var(--bg-selected); }
.rdt-caret { width: 16px; color: var(--fg-2); flex: none; font-size: 14px; line-height: 1; text-align: center; }
.rdt-scope-label { color: var(--fg-title); font-weight: 600; }
.rdt-scope-detail { color: var(--warn); font: 11px ui-monospace, SFMono-Regular, Menlo, monospace; }
.rdt-scope-count { color: var(--fg-4); font-size: 11px; }
.rdt-node-row { display: flex; gap: 6px; align-items: baseline; padding: 1px 10px; cursor: pointer; white-space: nowrap; min-width: 0; }
.rdt-node-row:hover { background: var(--bg-hover); }
.rdt-node-row.rdt-selected { background: var(--bg-selected); }
.rdt-more { color: var(--fg-4); padding: 2px 10px; font-style: italic; }
.rdt-more-button { display: block; width: 100%; text-align: left; background: none; border: 0; font: inherit; font-style: italic; color: var(--link); cursor: pointer; }
.rdt-more-button:hover { text-decoration: underline; }
.rdt-hint { color: var(--fg-4); font-size: 11px; padding: 8px 12px; }
#rdt-overlay { position: fixed; inset: 0; pointer-events: none; z-index: 2147482999; }
.rdt-hl { position: fixed; background: rgba(78,161,255,.18); outline: 2px solid #4ea1ff; border-radius: 2px; }
.rdt-hl-label { position: fixed; background: #4ea1ff; color: #0b1220; font: 600 11px/18px system-ui, sans-serif; padding: 0 6px; border-radius: 3px; white-space: nowrap; }
body.rdt-picking, body.rdt-picking * { cursor: crosshair !important; }
#rdt-flash { position: fixed; inset: 0; pointer-events: none; z-index: 2147482999; }
.rdt-flash-box { position: fixed; outline: 2px solid #b083f0; background: rgba(176,131,240,.18); border-radius: 2px; animation: rdt-fade .7s ease-out forwards; }
@keyframes rdt-fade { from { opacity: 1; } to { opacity: 0; } }
"""

let installStyle () =
    let style = createElement "style"
    style.id <- "ripple-devtools-style"
    style.textContent <- css
    document.head.appendChild style |> ignore
