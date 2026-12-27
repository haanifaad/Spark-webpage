import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const SRC = join(ROOT, "src");
const PUBLIC_DIR = join(ROOT, "public");

const errors = [];

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else if (/\.(ts|tsx|mjs)$/.test(entry.name)) files.push(full);
  }
  return files;
}

const sourceFiles = walk(SRC);
const routes = new Set();

for (const file of sourceFiles) {
  const rel = file.slice(ROOT.length + 1).replaceAll("\\", "/");
  const text = readFileSync(file, "utf8");
  const lines = text.split(/\r?\n/);

  if (file.includes(`${join("src", "app")}`)) {
    const match = rel.match(/^src\/app(\/.*)?\/page\.tsx$/);
    if (match) {
      routes.add(match[1] || "/");
    }
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const lineNo = i + 1;
    if (/\bconsole\.log\(/.test(line)) {
      errors.push(`${rel}:${lineNo}: unexpected console.log()`);
    }
    if (/\bdebugger\b/.test(line)) {
      errors.push(`${rel}:${lineNo}: unexpected debugger statement`);
    }
    if (/\bdangerouslySetInnerHTML\b/.test(line)) {
      errors.push(`${rel}:${lineNo}: unexpected dangerouslySetInnerHTML`);
    }
    if (/:\s*any\b|\bas\s+any\b/.test(line)) {
      errors.push(`${rel}:${lineNo}: avoid explicit 'any'`);
    }
    if (/target=["']_blank["']/.test(line)) {
      const windowText = lines.slice(i, i + 4).join(" ");
      if (!/rel=["'][^"']*(noreferrer|noopener)[^"']*["']/.test(windowText)) {
        errors.push(`${rel}:${lineNo}: target="_blank" requires rel="noopener" or rel="noreferrer"`);
      }
    }
  }

  // Verify local static image references exist under public/.
  for (const match of text.matchAll(/src=["'](\/brand\/[^"']+)["']/g)) {
    const assetPath = join(PUBLIC_DIR, match[1].slice(1));
    if (!existsSync(assetPath)) {
      errors.push(`${rel}: missing public asset ${match[1]}`);
    }
  }
}

// Verify internal href paths resolve to real app routes.
for (const file of sourceFiles) {
  const rel = file.slice(ROOT.length + 1).replaceAll("\\", "/");
  const text = readFileSync(file, "utf8");
  for (const match of text.matchAll(/href=["'](\/[a-z0-9-/]*)["']/g)) {
    const target = match[1];
    if (!routes.has(target)) {
      errors.push(`${rel}: internal href "${target}" does not match any page.tsx route`);
    }
  }
}

if (errors.length > 0) {
  console.error("Webpage lint failed:\n" + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}

console.log(`Webpage lint passed (${sourceFiles.length} source files, ${routes.size} routes checked).`);
