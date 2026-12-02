namespace Fable.Ripple.Dom

#if DEBUG
open Glutinum.Web
open Fable.Core
open Fable.Core.JsInterop
open Fable.Ripple.Internal

module internal DomDescription =

    let private isNode (value: obj) = jsInstanceof value Exports.Node

    let private classNameOf (element: Element) =
        // SVG elements expose `className` as an SVGAnimatedString.
        if jsTypeof element.className = "string" then
            element.className
        else
            element.getAttribute "class" |> Option.defaultValue ""

    let private tagName (element: Element) = element.tagName.ToLowerInvariant()

    let rec describe (node: Node) : string =
        if isNull node then
            "(detached)"
        elif node.nodeType = Exports.Node.ELEMENT_NODE then
            let element = unbox<Element> node

            let classes =
                (classNameOf element).Split(' ')
                |> Array.filter (fun c -> c.Length > 0)
                |> Array.truncate 3
                |> Array.map (fun c -> "." + c)
                |> String.concat ""

            let id =
                if System.String.IsNullOrEmpty element.id then
                    ""
                else
                    "#" + element.id

            "<" + tagName element + id + classes + ">"
        else
            let inParent text =
                match node.parentElement with
                | Some parent -> text + " in " + describe parent
                | None -> text

            if node.nodeType = Exports.Node.TEXT_NODE then
                inParent "text"
            elif node.nodeType = Exports.Node.COMMENT_NODE then
                inParent "<!-- -->"
            else
                "node"

    let private textOf (value: obj) =
        match value with
        | null -> ""
        | text -> string text

    let private labelText (element: Element) =
        match element.getAttribute "aria-labelledby" with
        | Some ids ->
            ids.Split([| ' ' |], System.StringSplitOptions.RemoveEmptyEntries)
            |> Array.choose (fun id -> Exports.document.getElementById id)
            |> Array.map (fun label -> textOf label.textContent)
            |> String.concat " "
        | None ->
            let labels: obj = element?labels

            if not (isNull labels) && unbox<int> labels?length > 0 then
                let first: obj = labels?item (0)
                textOf first?textContent
            else
                match element.closest "label" with
                | Some label -> textOf label.textContent
                | None -> ""

    let private accessibleName (element: Element) =
        let named =
            match element.getAttribute "aria-label" with
            | Some label -> label
            | None ->
                match tagName element with
                | "button"
                | "a"
                | "summary"
                | "label"
                | "option" -> textOf element.textContent
                | _ -> labelText element

        let text =
            System.String.Join(
                " ",
                named.Split(
                    [|
                        ' '
                        '\n'
                        '\t'
                    |],
                    System.StringSplitOptions.RemoveEmptyEntries
                )
            )

        if text.Length > 24 then
            text.Substring(0, 23) + "…"
        else
            text

    /// `describe`, with the accessible name of a button, a link or a labelled element.
    let describeTarget (target: obj) : string =
        if obj.ReferenceEquals(target, Exports.document) then
            "document"
        elif obj.ReferenceEquals(target, Exports.window) then
            "window"
        elif not (isNode target) then
            "target"
        else
            let node = unbox<Node> target
            let described = describe node

            if node.nodeType <> Exports.Node.ELEMENT_NODE then
                described
            else
                match accessibleName (unbox<Element> node) with
                | "" -> described
                | name -> described.Substring(0, described.Length - 1) + " \"" + name + "\">"

    let private tagOf (node: Node) : string =
        if isNull node then
            ""
        elif node.nodeType = Exports.Node.ELEMENT_NODE then
            tagName (unbox<Element> node)
        else
            match node.parentElement with
            | Some parent -> tagName parent
            | None -> ""

    let private describeWrite (binding: string) (target: Node) : string =
        if binding = "text" then
            Diagnostics.quoted (target.nodeValue |> Option.defaultValue "")
        else
            let element = unbox<Element> target

            if binding.StartsWith "attr:" then
                match element.getAttribute (binding.Substring 5) with
                | Some value -> Diagnostics.quoted value
                | None -> "(removed)"
            elif binding.StartsWith "class:" then
                if element.classList.contains (binding.Substring 6) then
                    "on"
                else
                    "off"
            elif binding.StartsWith "style:" then
                Diagnostics.quoted (
                    (unbox<HTMLElement> element).style.getPropertyValue (binding.Substring 6)
                )
            elif binding = "classList" then
                Diagnostics.quoted (classNameOf element)
            else
                ""

    let private describeBinding (target: obj) : string =
        if isNode target && (unbox<Node> target).nodeType = Exports.Node.ELEMENT_NODE then
            match tagName (unbox<Element> target) with
            | "input"
            | "select"
            | "textarea"
            | "button" -> describeTarget target
            | _ -> describe (unbox target)
        else
            describe (unbox target)

    do
        Diagnostics.describeBindingTarget <- describeBinding
        Diagnostics.isDomNode <- isNode
        Diagnostics.describeDom <- fun node -> describe (unbox node)
        Diagnostics.tagOf <- fun node -> tagOf (unbox node)
        Diagnostics.describeWrite <- fun binding target -> describeWrite binding (unbox target)
#endif

/// `Signal.autorun` for a DOM binding, without its warning: the devtools show `kind`, `name` and the node it writes to.
module internal Binding =
#if DEBUG
    let autorunOn (kind: string) (name: string) (target: obj) (fn: unit -> unit) : unit =
        if Fable.Ripple.Internal.Diagnostics.enabled then
            Fable.Ripple.Internal.Diagnostics.bindNext
                (if System.String.IsNullOrEmpty name then
                     kind
                 else
                     kind + ":" + name)
                target

        Fable.Ripple.Signal.autorunKept fn |> ignore
#else
    let inline autorunOn (kind: string) (name: string) (target: obj) (fn: unit -> unit) : unit =
        Fable.Ripple.Signal.autorunKept fn |> ignore
#endif
