//#region 7GUIs/Counter.fs?raw
var Counter_default = "module Demo.SevenGUIs.Counter\n\nopen Fable.Ripple\nopen Fable.Ripple.Dom\n\n// 7GUIs #1 - Counter: a value and a button that increments it.\n[<Component>]\nlet render () =\n    let count = Var.create 0\n\n    Html.div\n        [\n            Html.div\n                [\n                    attr.className \"row\"\n                    Html.output count\n                    Html.button\n                        [\n                            on.click (fun _ -> count.Value <- count.Value + 1)\n                            Html.text \"Count\"\n                        ]\n                ]\n        ]\n";
//#endregion
export { Counter_default as default };

//# sourceMappingURL=Counter.js.map