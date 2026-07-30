import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const outputDirectory = fileURLToPath(new URL("../dist/client/", import.meta.url));
const fontPath = "/assets/_vinext_fonts/";
const pagesFontPath = "/kinetic-ui-lab/assets/_vinext_fonts/";
const textExtensions = new Set([".html", ".rsc", ".css", ".js"]);

async function rewriteDirectory(directory) {
  const entries = await readdir(directory, { withFileTypes: true });

  await Promise.all(
    entries.map(async (entry) => {
      const path = join(directory, entry.name);

      if (entry.isDirectory()) {
        await rewriteDirectory(path);
        return;
      }

      const extension = entry.name.slice(entry.name.lastIndexOf("."));
      if (!textExtensions.has(extension)) return;

      const source = await readFile(path, "utf8");
      const output = source.replaceAll(fontPath, pagesFontPath);
      if (output !== source) await writeFile(path, output);
    }),
  );
}

await rewriteDirectory(outputDirectory);
