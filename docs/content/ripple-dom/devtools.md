---
title: Devtools
---

The devtools panel shows every update of the reactive graph: what started it, what it wrote, what that recomputed, and which DOM bindings ran. It also shows the dependency graph around a node and the scopes that own the nodes.

The devtools exist in debug builds only. A release build does not bundle any of their code.

## Setup

Reference `Fable.Ripple.Devtools` and call `Devtools.install`{fsharp} at the top of the entry module, before `Html.mount`{fsharp}:

```fsharp title="Main.fs"
module Main

open Fable.Ripple.Dom

Fable.Ripple.Devtools.Devtools.install ()

Html.mount "root" App.view |> ignore
```

Signals created at the top level of other modules get no creation site and no inferred name. Signals created by components and by `Html.mount`{fsharp} are recorded.

`dotnet fable watch` builds in Debug. `dotnet fable` builds in Release.

Press <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd> (<kbd>Option</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd> on macOS) to open the panel. You can also click the `◎ Ripple` button at the bottom centre of the page. <kbd>Esc</kbd> closes the panel.

Drag the top edge of the panel to resize it. You can also focus the edge and press <kbd>↑</kbd> and <kbd>↓</kbd>.

The panel keeps these settings across reloads: whether it is open, its height, **Dock**, **✦ Flash**, **While closed** and the theme.

### Dock

**default:** off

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
| <kbd>Esc</kbd> | Cancels **⌖ Pick**, else closes the panel |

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

Recording slows the page down:

- Creating 10,000 list rows takes about 50% longer from the click to the next frame.
- The script time alone is about 3 times longer. Timings the page measures itself are higher while recording.
- Each recorded write costs about 10 µs to capture its location.

### Limits

| Limit | Value |
| --- | --- |
| JavaScript tasks kept | 400 |
| Updates kept for one task | 400 |
| Steps, created nodes and disposed nodes kept, in total | 200,000 |
| Steps recorded for one update | 20,000 |
| Writes with a location in one update | 200 |

Past one of the first three limits, the oldest updates are dropped.

Past the step limit, the update records no more steps. Its flow gives the number of steps not recorded, such as `12 steps not recorded`.

Past the location limit, writes are recorded without a location.

## Source maps

Compile with `--sourceMaps` to see F# files and lines in the panel:

```bash
dotnet fable watch --sourceMaps
```

With source maps, the panel:

- shows `Counter.fs:12` instead of `Counter.fs.js:20`
- names a node after the variable it is bound to, such as `celsius`
- opens the file in your editor when you click a location, through Vite

A name given with `Debug.name`{fsharp} takes precedence over the variable name.

## Updates

An update is everything that happened between a cause and the moment the graph settled. The list shows the newest first.

The cause of an update is one of:

| Cause | Example |
| --- | --- |
| A DOM event handled by Ripple, with the line of its first write | `click on <button "Save"> → write at Form.fs:42` |
| A write from somewhere else, such as a timer or a promise | `write at Search.fs:42` |
| A write made by Ripple itself, such as a route change | `write in Routing.fs` |
| A write whose line is unknown | `write` |
| Scopes or nodes disposed outside any write or event | `dispose` |
| A mount, a list row or a first run, with no write | `build` |

A build in which a run writes a source is labelled as a write.

A button, a link or a labelled element is named by its text or its `aria-label`.

### Follow

**default:** on

Shows the newest update as it arrives. Selecting an update turns it off.

### Builds

**default:** on

Shows the updates labelled `build`. Turn it off to see only the updates that wrote a source.

### ✦ Flash

**default:** off

Outlines on the page the elements each recorded update writes to, up to 300 per update. Only DOM bindings are outlined.

### Flow

Select an update to see its flow. The columns follow causality: the cause, the writes, the derived values they invalidated, then the effects.

- Nodes alike are grouped, such as `text in <td> ×1000`.
- A written source shows the line of its write, such as `write at Form.fs:44`.
- The first run of a node created in the update follows the run that created it, with a dotted arrow.
- The nodes the update disposed are one `disposed ×N` box.
- A location opens the file in your editor when you click it.

| Colour | Meaning |
| --- | --- |
| Blue | A source was written |
| Green | A derived value changed |
| Amber, dashed | A derived value was recomputed to the same value. The propagation stopped there |
| Purple | An effect ran. For a DOM binding, the box shows what it wrote |

| Arrow | Meaning |
| --- | --- |
| Grey | The node ran because the node before it changed |
| Dotted orange | The cause of the update made this write |
| Dashed orange | An effect made this write |
| Dotted grey | The run before it created this node |

**Replay** shows the flow one column at a time. ◀ and ▶ move one column back or forward.

The flow fits the view until you zoom or pan it. After that, the zoom and position stay the same when you select another update. **Fit** fits the flow again.

| Action | Result |
| --- | --- |
| Wheel, or drag the background | Pan |
| <kbd>Ctrl</kbd> + wheel, or pinch | Zoom at the pointer |
| The percentage | Zoom to 100% |

### Flushes in one task

Writes outside an event handler each flush separately. When one JavaScript task flushes more than once, the list shows a banner such as `⚠ 100 flushes in one task: not batched`. Select the banner to see the kept updates of the task as one flow.

Wrap the writes in `Signal.batch`{fsharp} to make them one update.

## Graph

The graph shows the selected node, everything it depends on, and what depends on it two levels down. Nodes that ran in the latest update are teal.

The search box lists up to 300 live nodes whose `#id`, name or file matches, in that order. With an empty search, it lists the named nodes, the sources, and the computeds and effects that are not DOM bindings. Each row shows the node's `#id`.

Double-click a box in the flow or in the graph to centre the graph on it. The graph pans and zooms like the flow. After you zoom it, the graph keeps that zoom and centres on each node you select.

**⌖ Pick** selects the bindings of an element on the page. When the element and the elements around it have no binding, the outline says so and Pick stays on. Press <kbd>Esc</kbd> to cancel.

## Owners

Each of these is a scope:

| Label | Scope |
| --- | --- |
| `mount #app` | `Html.mount`{fsharp} into the element `#app` |
| `row 42` | A list row, with its key |
| `dynamic in <div.content>` | A branch of `Html.dynamic`{fsharp} or `Html.show`{fsharp}, with the element it renders into |
| `component Counter.render` | A `[<Component>]`{fsharp}, with its module and function |
| `Signal.root` | Any other `Signal.root`{fsharp} |

A scope owns the computeds and effects created in it, and the ones created by their runs. It disposes them when it leaves. It also lists the sources created in it. It does not dispose them.

A node that opens scopes, such as the effect of `Html.each`{fsharp}, shows how many: `opens 1000 scopes`.

Hover or focus a scope to outline the part of the page its bindings write to. Selecting a node expands the tree down to its scope.

A scope lists its first 60 child scopes. The button after them lists 200 more. The scope of the selected node is always listed.

## Inspector

The inspector shows the selected node:

- its value. **log** prints the raw value to the console.
- the element a binding writes to. **log** prints the element.
- the function, file and line that created it
- its owner scope
- **show in graph**, which opens the Graph tab on the node
- **Why did it run**, or **Why did it change** for a source: the chain from the cause to the node, step by step
- the update that created it, and the last update that changed or ran it
- what it depends on, and what uses it
- its last changes

When an update is selected, the chain is the one in that update. Otherwise it is the latest one, and the heading gives its update.

When writes or runs of the node were not recorded since, the heading says **Last recorded change**. A note gives how many were not recorded and the value now.

An update that is no longer kept is marked as dropped.

For a node that is gone, the inspector gives the update that disposed it and the last step recorded for it.

## Debug API

`Fable.Ripple` exposes the data behind the panel in the `Debug`{fsharp} module.

Nodes and scopes are identified by an `int` id. A node is a source, a computed or an effect.

In a Release build, every `Debug`{fsharp} function does nothing:

- `Debug.name`{fsharp} returns its argument.
- `Debug.mute`{fsharp} runs its function.
- The functions that read return `None`{fsharp}, `-1`, `null` or an empty array.

### Debug.enable

**type:** `unit -> unit`{fsharp}

Starts recording. `Devtools.install`{fsharp} calls it. Nodes created before it get no creation site.

### Debug.enableWithoutSites

**type:** `unit -> unit`{fsharp}

Starts recording without creation sites. Creating a node is faster. The panel shows no creation sites and infers no names.

### Debug.disable

**type:** `unit -> unit`{fsharp}

Stops recording. The nodes already known keep their names.

### Debug.isEnabled

**type:** `unit -> bool`{fsharp}

Whether `Debug.enable`{fsharp} was called and `Debug.disable`{fsharp} was not called since.

### Debug.setRecording

**type:** `bool -> unit`{fsharp}

Pauses or resumes the recording of updates. The nodes and scopes stay readable. **● Recording** in the panel calls it.

### Debug.isRecording

**type:** `unit -> bool`{fsharp}

Whether updates are recorded.

### Debug.settle

**type:** `unit -> unit`{fsharp}

Completes the update in progress. Without it, an update completes at the end of the current JavaScript task. Call it in tests before reading `Debug.updates`{fsharp}.

### Debug.clear

**type:** `unit -> unit`{fsharp}

Forgets the recorded updates. The nodes and scopes stay known.

### Debug.reset

**type:** `unit -> unit`{fsharp}

Forgets the recorded updates, nodes and scopes. Turns recording and creation sites back on. Handlers given to `Debug.onUpdate`{fsharp} stay registered.

A node that already exists gets a new id when it is next seen, with no scope.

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

Runs a function without recording. The nodes it creates are hidden, and so is everything they do later.

### Debug.nodes

**type:** `unit -> int[]`{fsharp}

The ids of the live nodes that are not muted.

### Debug.node

**type:** `int -> DebugNode option`{fsharp}

A node as it is now: its kind, label, value, sources, observers, scope, creation site, runs and time. `None`{fsharp} when it was disposed, collected or muted.

| Field | Value |
| --- | --- |
| `Value` | The value last computed. Reading it never runs a computed |
| `Stale` | `true`{fsharp} for a computed whose sources changed since it last ran |
| `Missed` | The writes or runs since its last recorded update that were not recorded |

### Debug.idOf

**type:** `'T -> int`{fsharp}

The id of a signal, a source or an effect handle. `-1` for anything else. `-1` while `Debug`{fsharp} is disabled, for a node it has not seen yet.

### Debug.value

**type:** `int -> obj`{fsharp}

The raw value of a node. `null` for an effect.

### Debug.scope

**type:** `int -> DebugScope option`{fsharp}

A scope as it is now: its label, list key, parent, the nodes it disposes, the sources created in it, its child scopes, and the node that was running when it opened. `None`{fsharp} when it was disposed or muted.

### Debug.rootScopes

**type:** `unit -> int[]`{fsharp}

The ids of the live scopes with no parent, oldest first.

### Debug.updates

**type:** `unit -> DebugUpdate[]`{fsharp}

The recorded updates that have completed, oldest first. An update does not change once it has completed.

### Debug.update

**type:** `int -> DebugUpdate option`{fsharp}

A recorded update. `None`{fsharp} when it is still in progress or was dropped.

### Debug.onUpdate

**type:** `(DebugUpdate -> unit) -> IDisposable`{fsharp}

Calls a handler with each update once it has completed. Dispose the result to stop.

A write made by a handler can complete another update. That update is passed to the handlers after the current one. After 100 updates in a row, the handlers are no longer called for that chain and the console shows an error.

### Debug.why

**type:** `int -> (DebugUpdate * DebugStep list) option`{fsharp}

Why a node last changed or ran: the steps from the cause to the node, oldest first, with their update. A write step gives its location.

### Debug.explain

**type:** `'T -> unit`{fsharp}

Prints to the console why a signal last changed or ran:

- the update and the location of its first write
- the steps, with the location of each write
- where the signal was created

With `Devtools.install`{fsharp} and source maps, locations are F# files and lines.

Needs recording: the panel open, or **While closed** on. While recording is off or paused, it prints so first. When writes or runs were not recorded since, it prints the last recorded change, how many were not recorded, and the value now.

### Debug.trace

**type:** `'T -> IDisposable`{fsharp}

Prints every change of a signal to the console, with its update and the chain that caused it. A computed recomputed to the same value is not printed. Dispose the result to stop.

If recording is off when it starts, it prints so. It prints the changes recorded once recording is on.

### Debug.exposeGlobal

**type:** `unit -> unit`{fsharp}

Exposes the functions of [Console](#console) as `__RIPPLE_DEBUG__` in the browser console. `Devtools.install`{fsharp} calls it.

## Console

`__RIPPLE_DEBUG__` holds these functions. A `name` is the label of a node, such as `celsius`.

### nodes

**type:** `() => number[]`

The ids of the live nodes.

### node

**type:** `(id: number) => object`

The node: `kind` (`source`, `computed` or `effect`), `label`, `value`, `sources`, `observers`, `site`, `missed` and more.

### value

**type:** `(id: number) => any`

The raw value of a node.

### log

**type:** `(id: number) => void`

Prints the raw value of a node.

### explain

**type:** `(idOrName: number | string) => void`

Prints why the node last changed or ran, like `Debug.explain`{fsharp}. It waits until the names of all live nodes are resolved.

A name explains the first 5 live nodes with that name, and says how many it left out.

### trace

**type:** `(idOrName: number | string) => () => void`

Prints every change, like `Debug.trace`{fsharp}. Call the returned function to stop. An id or a name with no live node prints so.

### why

**type:** `(idOrName: number | string) => object | null`

Returns `{ update, trigger, location, jsLocation, steps }`. A name gives the first live node with that name. `null` when nothing is recorded.

Each step has `node`, `label`, `kind` (`write`, `evaluate` or `run`) and `changed`:

- A write or an evaluation has `before` and `after`.
- A write has `location` and `jsLocation`.
- A run has `wrote`, what a binding wrote.

`location` is the F# file and line once its source map has loaded, else the JavaScript location.

### updates

**type:** `() => object[]`

The recorded updates.

### source

**type:** `(id: number) => Promise<string>`

The F# file and line that created the node. Added by `Devtools.install`{fsharp}.
