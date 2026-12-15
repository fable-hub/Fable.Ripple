---
title: Performance
---

Results from [js-framework-benchmark](https://github.com/krausest/js-framework-benchmark), the benchmark most JavaScript frameworks publish against. It builds a table of rows and measures the time, the memory and the bundle size of a set of operations on it.

Fable.Ripple.Dom 1.0.0-beta.12, with Fable.Ripple 1.0.0-beta.9, is measured against the hand-written DOM implementation, two fine-grained compilers and a virtual DOM. Every entry is the keyed variant. The [implementation](https://github.com/krausest/js-framework-benchmark/tree/master/frameworks/keyed/fable-ripple) renders the rows with `Html.template`{fsharp} and the selected row with `Signal.selector`{fsharp}.

The numbers are from the [results page](https://krausest.github.io/js-framework-benchmark/current.html) of 2026-12-14, run in Chrome 158. Each operation is the median of 15 measured runs after warmup, 25 for `select a row`. Memory and size are measured once. Lower is better everywhere.

The benchmark throttles the CPU on the operations that are otherwise too short to time, marked in the table below. Every framework is throttled the same way, so the ratios hold; the milliseconds in those rows are not comparable with the unthrottled ones.

Absolute numbers depend on the machine. The ratio against `vanillajs`, the hand-written implementation, is the figure to compare.

## Summary

Geometric mean of each group's ratios to `vanillajs`. 1.00 is the hand-written implementation.

| Group | vanillajs | Solid 1.9.3 | Svelte 5.42.1 | Fable.Ripple | React 19.2.0 |
| --- | --- | --- | --- | --- | --- |
| Operations | 1.00 | 1.12 | 1.20 | 1.07 | 1.81 |
| Memory | 1.00 | 1.26 | 1.45 | 1.43 | 2.54 |
| Size and startup | 1.00 | 1.14 | 2.13 | 2.59 | 11.05 |

## Operations

Time in milliseconds.

| Benchmark | vanillajs | Solid 1.9.3 | Svelte 5.42.1 | Fable.Ripple | React 19.2.0 |
| --- | --- | --- | --- | --- | --- |
| create 1,000 rows | 19.9 | 21.1 | 21.7 | 22.3 | 24.6 |
| replace all 1,000 rows | 21.2 | 23.1 | 24.4 | 23.9 | 28.4 |
| update every 10th row, 16 cycles (4x CPU) | 9.3 | 10.1 | 10.6 | 9.8 | 14.1 |
| select a row (4x CPU) | 2.6 | 3.1 | 4.8 | 2.5 | 5.5 |
| swap two rows (4x CPU) | 10.7 | 12.3 | 12.8 | 11.6 | 87.4 |
| remove a row (2x CPU) | 9.7 | 10.2 | 10.4 | 9.7 | 11.2 |
| create 10,000 rows | 206.9 | 220.8 | 223.3 | 225.2 | 341.6 |
| append 1,000 rows to 1,000, 2 cycles | 22.5 | 24.5 | 24.8 | 25.0 | 28.0 |
| clear 1,000 rows, 8 cycles (4x CPU) | 8.2 | 10.9 | 10.3 | 9.0 | 16.4 |

Updating every 10th row, selecting, swapping, removing and clearing are within 10% of the hand-written implementation: each writes the nodes that changed and nothing else. Creating, replacing and appending rows are 9% to 13% behind.

## Memory

Heap size in MB.

| Benchmark | vanillajs | Solid 1.9.3 | Svelte 5.42.1 | Fable.Ripple | React 19.2.0 |
| --- | --- | --- | --- | --- | --- |
| after load | 0.51 | 0.60 | 0.67 | 0.70 | 1.18 |
| after creating 1,000 rows | 1.86 | 2.67 | 2.86 | 2.56 | 4.39 |
| after creating and clearing 1,000 rows, 5 cycles | 0.65 | 0.77 | 0.99 | 1.00 | 1.95 |

In this implementation a row holds one `Var`{fsharp} for its label and three reactive bindings: the selected class, the id and the label. The hand-written version allocates none of these. The last row is measured after the table has been emptied, so it shows what a framework holds on to.

## Size and startup

Size of the implementation files, excluding CSS and HTTP headers.

| Benchmark | vanillajs | Solid 1.9.3 | Svelte 5.42.1 | Fable.Ripple | React 19.2.0 |
| --- | --- | --- | --- | --- | --- |
| Uncompressed (kB) | 11.3 | 11.5 | 26.6 | 32.5 | 190.3 |
| Brotli (kB) | 2.5 | 4.5 | 9.7 | 10.5 | 51.4 |
| First paint (ms) | 58.7 | 47.5 | 61.8 | 84.1 | 228.9 |

10.5 kB brotli is the application plus `Fable.Ripple`, `Fable.Ripple.Dom` and the part of the Fable JavaScript library it uses. Solid and Svelte compile their templates away; Fable.Ripple ships its DSL as runtime code.
