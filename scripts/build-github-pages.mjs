// The public site lives at SITE_URL. GitHub Pages keeps the old demo address working, but every
// page there only forwards visitors and search engines to the same page on the real domain,
// so the two copies do not compete in search results.
// Run by .github/workflows/pages.yml: node scripts/build-github-pages.mjs <output folder>

import { readdir, mkdir, writeFile, copyFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_URL } from "./site-data.mjs";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(projectRoot, "dist");
const out = path.resolve(process.argv[2] || path.join(projectRoot, "_github-pages"));

async function htmlFiles(folder, prefix = "") {
  const entries = await readdir(folder, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) files.push(...(await htmlFiles(path.join(folder, entry.name), relative)));
    else if (entry.name.endsWith(".html") && entry.name !== "404.html") files.push(relative);
  }
  return files;
}

const esc = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

for (const file of await htmlFiles(dist)) {
  const target = `${SITE_URL}/${file}`.replace(/index\.html$/, "");
  const page = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Pavers' Crete LLC</title>
    <link rel="canonical" href="${esc(target)}" />
    <meta http-equiv="refresh" content="0; url=${esc(target)}" />
  </head>
  <body>
    <p>This site moved to <a href="${esc(target)}">${esc(target)}</a>.</p>
  </body>
</html>
`;
  await mkdir(path.dirname(path.join(out, file)), { recursive: true });
  await writeFile(path.join(out, file), page);
}
// A 404 for any other address on the old demo site.
await writeFile(path.join(out, "404.html"), `<!doctype html>
<html lang="en"><head><meta charset="UTF-8" /><title>Pavers' Crete LLC</title><meta http-equiv="refresh" content="0; url=${SITE_URL}/" /></head>
<body><p>This site moved to <a href="${SITE_URL}/">${SITE_URL}</a>.</p></body></html>
`);
await copyFile(path.join(dist, "favicon.ico"), path.join(out, "favicon.ico"));
console.log(`GitHub Pages: forwarding pages written to ${out}`);
