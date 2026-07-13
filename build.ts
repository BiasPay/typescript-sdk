import { rm } from "node:fs/promises";
import isolatedDecl from "bun-plugin-isolated-decl";

// Standalone bundle of src -> dist, so the mirror-published package can build itself
// via `prepare` without the monorepo generator. Mirrors bundle() in sdk-gen's
// generators/typescript/index.ts.
const root = import.meta.dir;

await rm(`${root}/dist`, { recursive: true, force: true });

// https://github.com/ryoppippi/bun-plugin-isolated-decl/issues/11
const extraFiles = ["generated", "types", "utility_types", "auto_pagination", "expands"];

const entrypoints = [
    ...extraFiles.map((file) => `${root}/src/${file}.ts`),
    // Order matters, index.ts should be last
    `${root}/src/index.ts`,
];

await Bun.build({
    entrypoints,
    outdir: `${root}/dist`,
    plugins: [isolatedDecl()],
});

// Remove extra empty .js files (only their .d.ts are needed).
for (const file of extraFiles) {
    const path = `${root}/dist/${file}.js`;
    if (await Bun.file(path).exists()) await rm(path);
}
