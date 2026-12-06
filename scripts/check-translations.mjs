import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";

const root = new URL("../client/src/", import.meta.url);
const load = file => JSON.parse(readFileSync(new URL("lib/" + file, root), "utf8"));
const campaigns = load("campaign-copy.json");
const errors = new Set();
const catalogs = Object.entries({ "fr-CA": "french", "pa-Guru": "punjabi", "zh-Hans": "chinese", tl: "tagalog" })
  .map(([tag, name]) => [tag, { ...campaigns[tag], ...load(name + "-copy.json") }]);

function markers(text) {
  return Array.from(text.matchAll(/<(\d+)>[^<>]+<\/\1>/g), match => match[1]).sort().join(",");
}

function check(key, file) {
  for (const [tag, catalog] of catalogs) {
    const value = catalog[key];
    if (!value?.trim() || markers(key) !== markers(value)) {
      errors.add(file + " [" + tag + "] " + key);
    }
  }
}

const sharedNames = new Set(["Facebook", "Instagram", "LinkedIn", "info@sukhisahota.ca"]);

function scan(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) scan(file);
    else if (/\.tsx?$/.test(file)) {
      const source = ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true);
      function visit(node) {
        const sharedPage = !file.includes("/components/ui/") && entry.name !== "AutobiographyFr.tsx";
        if (sharedPage && ts.isJsxText(node) && /[a-z]{2}/i.test(node.text) && !sharedNames.has(node.text.trim())) {
          errors.add(entry.name + " contains untranslated JSX: " + node.text.trim());
        }
        if (ts.isCallExpression(node) && node.expression.getText(source) === "copy" &&
            node.arguments[0] && ts.isStringLiteralLike(node.arguments[0])) check(node.arguments[0].text, entry.name);
        ts.forEachChild(node, visit);
      }
      visit(source);
    }
  }
}
scan(root.pathname);
for (const key of new Set(Object.values(campaigns).flatMap(Object.keys))) check(key, "campaign-copy.json");
if (errors.size) throw new Error("Missing or incomplete translations:\n" + [...errors].join("\n"));
