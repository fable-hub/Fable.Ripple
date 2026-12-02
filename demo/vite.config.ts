import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

// Kept in sync with the import line in styles/app.css.
const STANDALONE_IMPORT = '@import "./standalone.css";';

// https://vitejs.dev/config/
export default defineConfig((env) => {
    const isDevelpoment = env.mode === "development";
    const isDevtools = env.mode === "devtools";

    return {
        css: {
            devSourcemap: isDevelpoment,
        },
        plugins: [
            {
                // Rollup ignores sourceMappingURL comments, so Fable's maps are passed in explicitly.
                name: "fable-source-maps",
                apply: "build",
                load(id) {
                    if (id.endsWith(".fs.js") && existsSync(id + ".map")) {
                        return {
                            code: readFileSync(id, "utf8"),
                            map: JSON.parse(readFileSync(id + ".map", "utf8")),
                        };
                    }
                },
            },
            {
                name: "drop-standalone-css",
                apply: "build",
                enforce: "pre",
                transform(code, id) {
                    if (id.includes("styles/app.css")) {
                        if (!code.includes(STANDALONE_IMPORT)) {
                            this.error(
                                `expected ${STANDALONE_IMPORT} in app.css`,
                            );
                        }
                        return code.replace(STANDALONE_IMPORT, "");
                    }
                },
            },
        ],
        build: {
            rollupOptions: {
                output: {
                    // The devtools find the application frame on a stack by its file, which a bundle erases.
                    preserveModules: isDevtools,
                    preserveModulesRoot: isDevtools ? fileURLToPath(new URL("..", import.meta.url)) : undefined,
                    // Fixed, not hashed: the docs site links this path directly from
                    // demo.md, which cannot know a hash chosen at build time.
                    entryFileNames: isDevtools ? "assets/[name].js" : "assets/main.js",
                    assetFileNames: (chunk) =>
                        chunk.names?.some((name) => name.endsWith(".css"))
                            ? "assets/main.css"
                            : "assets/[name]-[hash][extname]",
                },
            },
        },
        server: {
            host: true,
            watch: {
                // A .fs change makes Vite full-reload, which discards the hot update.
                ignored: ["**/*.fs"]
            }
        },
        clearScreen: false,
    };
});
