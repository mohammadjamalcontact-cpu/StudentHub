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
    if (item && typeof item === "object" && !Array.isArray(item)) {
      flatten(item, path, output);
    } else {
      output.set(path, String(item));
    }
  }
  return output;
}

function placeholders(value) {
  return [...value.matchAll(/\{([a-zA-Z0-9_]+)(?:,[^}]*)?\}/g)]
    .map((match) => match[1])
    .sort()
    .join("|");
}

const reference = flatten(dictionaries.get("en"));
let failed = false;

for (const locale of locales.filter((item) => item !== "en")) {
  const current = flatten(dictionaries.get(locale));
  const missing = [...reference.keys()].filter((key) => !current.has(key));
  const extra = [...current.keys()].filter((key) => !reference.has(key));
  const placeholderMismatches = [...reference.keys()].filter(
    (key) => current.has(key) && placeholders(reference.get(key)) !== placeholders(current.get(key))
  );

  if (missing.length || extra.length || placeholderMismatches.length) {
    failed = true;
    console.error("Locale validation failed for " + locale + ".");
    if (missing.length) console.error("Missing keys:", missing.join(", "));
    if (extra.length) console.error("Unexpected keys:", extra.join(", "));
    if (placeholderMismatches.length) console.error("Placeholder mismatches:", placeholderMismatches.join(", "));
  } else {
    console.log(locale + ": " + current.size + " messages checked.");
  }
}

if (failed) process.exit(1);
console.log("Locale key and placeholder validation passed.");
