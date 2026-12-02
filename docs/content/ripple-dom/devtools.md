---
title: Devtools
---

The devtools panel shows each update of the reactive graph. For each update, it shows the cause, the writes, the recomputed values and the DOM bindings that ran.

The panel also shows the dependency graph around a node, and the scopes that own the nodes.

<video src="/Fable.Ripple/media/devtools.mp4" autoplay loop muted playsinline controls width="1280" height="880" style="width: 100%; height: auto;"></video>

To try the panel, open the [demo with devtools](../demo/devtools.md). That page runs the demo in a Debug build.

The devtools work in a Debug build only. A Release build contains no devtools code.

## Setup

Reference `Fable.Ripple.Devtools` and call `Devtools.install`{fsharp} at the top of the entry module, before `Html.mount`{fsharp}:

```fsharp title="Main.fs"
module Main

open Fable.Ripple.Dom

Fable.Ripple.Devtools.Devtools.install ()

Html.mount "root" App.view |> ignore
```

The panel records the signals that components and `Html.mount`{fsharp} create. A signal created at the top level of another module has no creation site and no inferred name.

`dotnet fable watch` builds in Debug. `dotnet fable` builds in Release.

Press <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd> (<kbd>Option</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd> on macOS) to open the panel. You can also click the `◎ Ripple` button at the bottom center of the page. <kbd>Esc</kbd> closes the panel.

Drag the top edge of the panel to resize it. You can also focus the edge and press <kbd>↑</kbd> and <kbd>↓</kbd>.

The panel keeps these settings across reloads: whether it is open, its height, **Dock**, **✦ Flash**, **While closed** and the theme.

### Dock

**default:** on

Reserves space for the panel at the bottom of the page. The page scrolls above the panel. When off, the panel covers the bottom of the page.

### Theme

**default:** System

Switches between **System**, **Light** and **Dark**. **System** follows the operating system setting.

### Keyboard

| Key | Result |
| --- | --- |
| <kbd>Tab</kbd> | Moves between the header, the lists and the inspector |
| <kbd>↑</kbd> <kbd>↓</kbd> <kbd>Home</kbd> <kbd>End</kbd> | Moves within the update list, the node list and the scope tree |
| <kbd>↓</kbd> in the search box | Moves to the first result |
| <kbd>Enter</kbd> or <kbd>Space</kbd> | Selects the focused update, node, box or link |
| <kbd>O</kbd> | Opens the location of the focused update, node or box in the editor |
| <kbd>→</kbd> <kbd>←</kbd> | Expands or collapses the focused scope |
| <kbd>Esc</kbd> | Cancels **⌖ Pick**. When Pick is off, closes the panel |

## Recording

The panel records updates while it is open.

While the panel is closed, it records no updates and captures no creation sites. It still tracks node names, bindings and scopes. `attr.bindValue`{fsharp} and `attr.bindChecked`{fsharp} still capture their location.

Nodes created while nothing is recorded have no creation site. To see where the nodes of the first render were created, open the panel and reload the page.

When the page writes signals while nothing is recorded, the update list shows how many, such as `⋯ 12 writes not recorded`.

### ● Recording

**default:** on

Pauses and resumes recording.

### While closed

**default:** off

Keeps recording while the panel is closed.

### Clear

Forgets the recorded updates and the selection.

### Cost

Recording makes the page slower:

- Creating 10,000 list rows takes about 50% longer from the click to the next frame.
- The script time alone is about 3 times longer.
- Timings that the page measures itself are higher during recording.
- Each recorded write costs about 10 µs to capture its location.

### Limits

| Limit | Value |
| --- | --- |
| JavaScript tasks kept | 400 |
| Updates kept for one task | 400 |
| Steps, created nodes and disposed nodes kept, in total | 200,000 |
| Steps recorded for one update | 20,000 |
| Writes with a location in one update | 200 |

When the panel reaches one of the first three limits, it drops the oldest updates.

When an update reaches the step limit, the panel records no more steps for that update. The flow shows the number of steps that it did not record, such as `12 steps not recorded`.

When an update reaches the location limit, the panel records the next writes without a location.

## Source maps

Compile with `--sourceMaps` to see F# files and lines in the panel:

```bash
dotnet fable watch --sourceMaps
```

With source maps, the panel:

- shows `Counter.fs:12` instead of `Counter.fs.js:20`
- names a node after the variable it is bound to, such as `celsius`
- opens the file in your editor when you click a location. This needs the Vite dev server.

A name from `Debug.name`{fsharp} replaces the variable name.

## Updates

An update contains all the changes from one cause until the graph settles. The list shows the newest update first.

The cause of an update is one of:

| Cause | Example |
| --- | --- |
| A DOM event handled by Ripple, with the line of its first write | `click on <button "Save"> → write at Form.fs:42` |
| A write from somewhere else, such as a timer or a promise | `write at Search.fs:42` |
| A write made by Ripple itself, such as a route change | `write in Routing.fs` |
| A write whose line is unknown | `write` |
| Scopes or nodes disposed outside any write or event | `dispose` |
| A mount, a list row or a first run, with no write | `build` |

When a run in a build writes a source, the panel labels the update as a write.

The panel names a button, a link or a labeled element by its text or its `aria-label`.

### Follow

**default:** on

Shows the newest update when it arrives. When you select an update, Follow turns off.

### Builds

**default:** on

Shows the updates labeled `build`. To see only the updates that wrote a source, turn Builds off.

### ✦ Flash

**default:** off

Outlines the page elements that each recorded update writes to. It outlines a maximum of 300 elements for each update.

Flash outlines only the writes of DOM bindings. It does not outline the writes of code in `Debug.mute`{fsharp}.

### Flow

Select an update to see its flow. The columns show the cause, then the writes, then the derived values that the writes invalidated, then the effects.

- Similar nodes are in one box, such as `text in <td> ×1000`.
- A written source shows the line of its write, such as `write at Form.fs:44`.
- When the update creates a node, a dotted arrow connects the run that created the node to the first run of the node.
- One `disposed ×N` box shows the nodes that the update disposed.
- When you click a location, the file opens in your editor.

| Color | Meaning |
| --- | --- |
| Blue | A source was written |
| Green | A derived value changed |
| Amber, dashed | A derived value was recomputed to the same value. The update stopped at this node |
| Purple | An effect ran. For a DOM binding, the box shows what it wrote |

| Arrow | Meaning |
| --- | --- |
| Grey | The node ran because the node before it changed |
| Dotted orange | The cause of the update made this write |
| Dashed orange | An effect made this write |
| Dotted grey | The run before it created this node |

**Replay** shows the flow one column at a time. ◀ and ▶ move one column back or forward.

The flow fits the view until you zoom or pan it. After that, the zoom and the position stay the same when you select another update. **Fit** fits the flow in the view again.

| Action | Result |
| --- | --- |
| Wheel, or drag the background | Pan |
| <kbd>Ctrl</kbd> + wheel, or pinch | Zoom at the pointer |
| The percentage | Zoom to 100% |

### Flushes in one task

Each write outside an event handler flushes separately. When one JavaScript task flushes more than once, the list shows a banner, such as `⚠ 100 flushes in one task: not batched`. Select the banner to see the updates of that task in one flow.

Wrap the writes in `Signal.batch`{fsharp} to make them one update.

## Graph

The graph shows the selected node, all the nodes that it depends on, and the nodes that depend on it to two levels. The nodes that ran in the latest update are teal.

The search box lists a maximum of 300 live nodes. It shows the nodes whose `#id` matches first, then the nodes whose name matches, then the nodes whose file matches.

When the search is empty, the list shows the named nodes, the sources, and the computeds and effects that are not DOM bindings. Each row shows the `#id` of the node.

To center the graph on a box, double-click the box in the flow or in the graph. The graph pans and zooms like the flow. After you zoom the graph, it keeps that zoom and centers on each node that you select.

**⌖ Pick** selects the bindings of an element on the page. When the element and the elements around it have no binding, the outline shows a message and Pick stays on. To cancel Pick, press <kbd>Esc</kbd>.

## Owners

Each of these is a scope:

| Label | Scope |
| --- | --- |
| `mount #app` | `Html.mount`{fsharp} into the element `#app` |
| `row 42` | A list row, with its key |
| `dynamic in <div.content>` | A branch of `Html.dynamic`{fsharp} or `Html.show`{fsharp}, with the element it renders into |
| `component Counter.render` | A `[<Component>]`{fsharp}, with its module and function |
| `Signal.root` | Any other `Signal.root`{fsharp} |

A scope owns the computeds and effects created in it, and the computeds and effects that their runs create. The scope disposes them when it is removed.

A scope also lists the sources created in it. The scope does not dispose these sources.

A node that opens scopes, such as the effect of `Html.each`{fsharp}, shows the number of scopes, such as `opens 1000 scopes`.

To outline the part of the page that the bindings of a scope write to, hover over the scope or focus it. When you select a node, the tree expands to the scope of that node.

A scope lists its first 60 child scopes. The button after them lists 200 more. The tree always lists the scope of the selected node.

## Inspector

The inspector shows these data for the selected node:

- The value of the node. **log** prints the raw value in the console.
- For a binding, the element that it writes to. **log** prints the element.
- The function, file and line that created the node.
- The scope that owns the node.
- **show in graph**, which opens the Graph tab on the node.
- **Why did it run**, or **Why did it change** for a source. This is the chain from the cause to the node, step by step.
- The update that created the node, and the last update that changed it or ran it.
- The nodes that it depends on, and the nodes that use it.
- The last changes of the node.

When an update is selected, the chain comes from that update. Otherwise, the chain comes from the latest update, and the heading shows the number of that update.

If the panel did not record some writes or runs of the node after that update, the heading shows **Last recorded change**. A note shows the number of changes that the panel did not record, and the current value.

When the panel no longer keeps an update, the inspector marks that update as dropped.

For a disposed node, the inspector shows the update that disposed it and the last step that the panel recorded for it.

## Debug API

`Fable.Ripple` exposes the data behind the panel in the `Debug`{fsharp} module.

Each node and each scope has an `int` id. A node is a source, a computed or an effect.

In a Release build, every `Debug`{fsharp} function does nothing:

- `Debug.name`{fsharp} returns its argument.
- `Debug.mute`{fsharp} runs its function.
- The functions that read data return `None`{fsharp}, `-1`, `null` or an empty array.

### Debug.enable

**type:** `unit -> unit`{fsharp}

Starts recording. `Devtools.install`{fsharp} calls it. Nodes created before this call have no creation site.

### Debug.enableWithoutSites

**type:** `unit -> unit`{fsharp}

Starts recording without creation sites. Node creation is faster, but the panel shows no creation sites and infers no names.

### Debug.disable

**type:** `unit -> unit`{fsharp}

Stops recording. The nodes that Debug already knows keep their names.

### Debug.isEnabled

**type:** `unit -> bool`{fsharp}

Returns `true`{fsharp} when `Debug.enable`{fsharp} was called and `Debug.disable`{fsharp} was not called after it.

### Debug.setRecording

**type:** `bool -> unit`{fsharp}

Pauses or resumes the recording of updates. You can still read the nodes and scopes. **● Recording** in the panel calls this function.

### Debug.isRecording

**type:** `unit -> bool`{fsharp}

Returns `true`{fsharp} when Debug records updates.

### Debug.settle

**type:** `unit -> unit`{fsharp}

Completes the update in progress. Without it, an update completes at the end of the current JavaScript task. Call it in tests before reading `Debug.updates`{fsharp}.

### Debug.clear

**type:** `unit -> unit`{fsharp}

Forgets the recorded updates. Debug still knows the nodes and scopes.

### Debug.reset

**type:** `unit -> unit`{fsharp}

Forgets the recorded updates, nodes and scopes. Starts recording and creation sites again. The handlers given to `Debug.onUpdate`{fsharp} stay registered.

A node that already exists gets a new id the next time that Debug sees it. That node has no scope.

### Debug.name

**type:** `string -> 'T -> 'T`{fsharp}

Names a source, a derived signal or an effect. Returns its argument.

```fsharp
let count = Var.create 0 |> Debug.name "count"
```

In a `[<Component>]`{fsharp} function, a `Var` bound with `let` is named after its binding. `Debug.name`{fsharp} replaces that name.

### Debug.nameScope

**type:** `string -> unit`{fsharp}

Names the scope being built. Call it at the top of a component.

### Debug.mute

**type:** `(unit -> 'a) -> 'a`{fsharp}

Runs a function without recording. The nodes that the function creates are hidden. Their later writes and runs are also hidden.

### Debug.nodes

**type:** `unit -> int[]`{fsharp}

Returns the ids of the live nodes that are not muted.

### Debug.node

**type:** `int -> DebugNode option`{fsharp}

Returns the current state of a node: its kind, label, value, sources, observers, scope, creation site, runs and time. Returns `None`{fsharp} when the node was disposed, collected or muted.

| Field | Value |
| --- | --- |
| `Value` | The value last computed. Reading it never runs a computed |
| `Stale` | `true`{fsharp} for a computed whose sources changed since it last ran |
| `Missed` | The number of writes or runs after its last recorded update that Debug did not record |

### Debug.idOf

**type:** `'T -> int`{fsharp}

Returns the id of a signal, a source or an effect handle. Returns `-1` for other values. While `Debug`{fsharp} is disabled, it also returns `-1` for a node that Debug has not seen.

### Debug.value

**type:** `int -> obj`{fsharp}

Returns the raw value of a node. Returns `null` for an effect.

### Debug.scope

**type:** `int -> DebugScope option`{fsharp}

Returns the current state of a scope: its label, list key, parent, the nodes that it disposes, the sources created in it, its child scopes, and the node that was running when it opened. Returns `None`{fsharp} when the scope was disposed or muted.

### Debug.rootScopes

**type:** `unit -> int[]`{fsharp}

Returns the ids of the live scopes that have no parent, oldest first.

### Debug.updates

**type:** `unit -> DebugUpdate[]`{fsharp}

Returns the recorded updates that are complete, oldest first. A complete update does not change.

### Debug.update

**type:** `int -> DebugUpdate option`{fsharp}

Returns a recorded update. Returns `None`{fsharp} when the update is in progress or was dropped.

### Debug.onUpdate

**type:** `(DebugUpdate -> unit) -> IDisposable`{fsharp}

Calls a handler with each update when the update is complete. To stop, dispose the result.

A write in a handler can complete another update. Debug gives that update to the handlers after the current update. After 100 updates in one chain, Debug stops calling the handlers for that chain and shows an error in the console.

### Debug.why

**type:** `int -> (DebugUpdate * DebugStep list) option`{fsharp}

Returns why a node last changed or ran: the steps from the cause to the node, oldest first, with their update. A write step contains its location.

### Debug.explain

**type:** `'T -> unit`{fsharp}

Prints to the console why a signal last changed or ran:

- the update and the location of its first write
- the steps, with the location of each write
- where the signal was created

With `Devtools.install`{fsharp} and source maps, locations are F# files and lines.

This function needs recording. Open the panel, or turn on **While closed**. When recording is off or paused, it prints a message first.

When Debug did not record some writes or runs after the last recorded change, it prints that change, the number of changes that Debug did not record, and the current value.

### Debug.trace

**type:** `'T -> IDisposable`{fsharp}

Prints each change of a signal in the console, with its update and the chain that caused it. It does not print a computed that was recomputed to the same value. To stop, dispose the result.

When recording is off at the start, it prints a message. It prints the changes that Debug records after recording starts.

### Debug.exposeGlobal

**type:** `unit -> unit`{fsharp}

Exposes the functions of [Console](#console) as `__RIPPLE_DEBUG__` in the browser console. `Devtools.install`{fsharp} calls it.

## Console

`__RIPPLE_DEBUG__` holds these functions. A `name` is the label of a node, such as `celsius`.

### nodes

**type:** `() => number[]`

Returns the ids of the live nodes.

### node

**type:** `(id: number) => object`

Returns the node: `kind` (`source`, `computed` or `effect`), `label`, `value`, `sources`, `observers`, `site`, `missed` and more.

### value

**type:** `(id: number) => any`

Returns the raw value of a node.

### log

**type:** `(id: number) => void`

Prints the raw value of a node in the console.

### explain

**type:** `(idOrName: number | string) => void`

Prints why the node last changed or ran, like `Debug.explain`{fsharp}. It waits until the names of all live nodes are known.

With a name, it explains the first 5 live nodes that have that name, and prints the number of other nodes.

### trace

**type:** `(idOrName: number | string) => () => void`

Prints each change, like `Debug.trace`{fsharp}. To stop, call the returned function. When no live node has that id or name, it prints a message.

### why

**type:** `(idOrName: number | string) => object | null`

Returns `{ update, trigger, location, jsLocation, steps }`. With a name, it uses the first live node that has that name. Returns `null` when Debug recorded nothing for the node.

Each step has `node`, `label`, `kind` (`write`, `evaluate` or `run`) and `changed`:

- A write or an evaluation has `before` and `after`.
- A write has `location` and `jsLocation`.
- A run has `wrote`, the value that a binding wrote.

`location` is the F# file and line when its source map is loaded. Otherwise, it is the JavaScript location.

### updates

**type:** `() => object[]`

Returns the recorded updates.

### source

**type:** `(id: number) => Promise<string>`

Returns the F# file and line that created the node. `Devtools.install`{fsharp} adds this function.
