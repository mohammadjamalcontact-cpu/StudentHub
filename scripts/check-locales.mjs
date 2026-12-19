import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const locales = ["en", "ar"];
const dictionaries = new Map();

for (const locale of locales) {
  const source = await readFile(resolve("messages", locale + ".json"), "utf8");
  dictionaries.set(locale, JSON.parse(source));
}

function flatten(value, prefix = "", output = new Map()) {
  for (const [key, item] of Object.entries(value)) {
    const path = prefix ? prefix + "." + key : key;
    if (item && typeof item === "object" && !Array.isArray(item)) flatten(item, path, output);
    else output.set(path, String(item));
  }
  return output;
}

const reference = flatten(dictionaries.get("en"));
const current = flatten(dictionaries.get("ar"));
const missing = [...reference.keys()].filter((key) => !current.has(key));
const extra = [...current.keys()].filter((key) => !reference.has(key));

if (missing.length || extra.length) {
  console.error("Locale validation failed.");
  if (missing.length) console.error("Missing Arabic keys:", missing.join(", "));
  if (extra.length) console.error("Unexpected Arabic keys:", extra.join(", "));
  process.exit(1);
}

console.log("Locale structure check passed: " + reference.size + " English/Arabic messages.");
