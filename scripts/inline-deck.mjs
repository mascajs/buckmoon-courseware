#!/usr/bin/env node
// Inline local stylesheets and scripts into one self-contained HTML deck.
// Usage: node inline-deck.mjs <source.html> <output.html>
// Only local relative files are inlined; remote URLs are left as they are and reported.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, resolve, isAbsolute } from "node:path";

const [, , src, out] = process.argv;
if (!src || !out) {
  console.error("Usage: node inline-deck.mjs <source.html> <output.html>");
  process.exit(2);
}

const base = dirname(resolve(src));
let html = readFileSync(src, "utf8");
const remote = [];

const local = (href) => !/^(?:[a-z]+:)?\/\//i.test(href) && !href.startsWith("data:");
const load = (href) => {
  const p = isAbsolute(href) ? href : resolve(base, href.split(/[?#]/)[0]);
  if (!existsSync(p)) throw new Error(`Missing file: ${href} (looked in ${p})`);
  return readFileSync(p, "utf8");
};

html = html.replace(/<link\b[^>]*rel=["']stylesheet["'][^>]*>/gi, (tag) => {
  const href = (tag.match(/href=["']([^"']+)["']/i) || [])[1];
  if (!href) return tag;
  if (!local(href)) { remote.push(href); return tag; }
  return `<style>\n${load(href).replace(/<\/style/gi, "<\\/style")}\n</style>`;
});

html = html.replace(/<script\b([^>]*)\bsrc=["']([^"']+)["']([^>]*)><\/script>/gi, (tag, pre, href, post) => {
  if (!local(href)) { remote.push(href); return tag; }
  const attrs = `${pre}${post}`.replace(/\s+/g, " ").trim();
  return `<script${attrs ? " " + attrs : ""}>\n${load(href).replace(/<\/script/gi, "<\\/script")}\n</script>`;
});

writeFileSync(out, html, "utf8");
console.log(`Wrote ${out}`);
if (remote.length) console.log(`Left remote (needs network in class): ${remote.join(", ")}`);
