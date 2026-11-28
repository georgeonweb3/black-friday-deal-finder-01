// Friday Check — the hand-in program for the Black Friday deal finder.
// Node 22, standard library only. It takes the site in app/ and the renders
// in screenshots/ from beside this file, copies them to the output directory
// the grader reads, and writes dossier.json there with the vendored make.fun
// library. The library file itself is left exactly as the kit shipped it:
// the scorer rebuilds the dossier with its own copy and compares bytes.
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Preflight: fail loudly instead of handing in a half-formed entry. The
// site is worthless without its front page, and the judge reads the entry
// mostly through its screenshots, so fewer than 3 of them is a broken build.
const frontPage = join(repoRoot, "app", "index.html");
if (!existsSync(frontPage)) {
  throw new Error("refusing to hand in: app/index.html is missing");
}
const shotFiles = existsSync(join(repoRoot, "screenshots"))
  ? readdirSync(join(repoRoot, "screenshots")).filter((name) => !name.startsWith("."))
  : [];
if (shotFiles.length < 3) {
  throw new Error(`refusing to hand in: only ${shotFiles.length} screenshot(s), need 3 or 4`);
}

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, "app"), join(outputDir, "app"), { recursive: true });

const shotsDir = join(outputDir, "screenshots");
mkdirSync(shotsDir, { recursive: true });
if (existsSync(join(repoRoot, "screenshots"))) {
  cpSync(join(repoRoot, "screenshots"), shotsDir, { recursive: true });
}

// Caps mirror the scorer's own limits: at most 4 screenshots, each at most
// 256 KiB; app/ at most 993 files and directories and 16 MiB in all; the
// dossier text at most 160 KiB. An entry past any cap is refused here first,
// so a bad build fails loudly instead of reaching the judge half-formed.
writeFileSync(
  join(outputDir, "dossier.json"),
  buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
