/**
 * @open-gitagent/gitagent parses SKILL.md frontmatter with /\n/ only (no CRLF).
 * Editors on Windows often flip these files to CRLF and validation then fails.
 */
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "skills");

function walkSkills(dir) {
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, name.name);
    if (name.isDirectory()) walkSkills(p);
    else if (name.name === "SKILL.md") fix(p);
  }
}

function fix(path) {
  const raw = readFileSync(path, "utf8");
  if (!raw.includes("\r\n")) return;
  writeFileSync(path, raw.replace(/\r\n/g, "\n"), "utf8");
}

walkSkills(root);
