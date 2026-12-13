import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const readme = await readFile(new URL("../README.md", import.meta.url), "utf8");
const codeLicense = await readFile(new URL("../LICENSE", import.meta.url), "utf8");
const docsLicense = await readFile(new URL("../LICENSE-DOCUMENTATION", import.meta.url), "utf8");

test("source-code MIT scope is explicit", () => {
  assert.match(readme, /Source code:\*\* MIT License/);
  assert.match(codeLicense, /applies only to original source code/i);
});

test("documentation has a separate CC BY 4.0 notice", () => {
  assert.match(readme, /Original documentation:\*\* Creative Commons Attribution 4\.0/i);
  assert.match(docsLicense, /Creative Commons Attribution 4\.0 International/i);
  assert.match(docsLicense, /creativecommons\.org\/licenses\/by\/4\.0\/legalcode/);
});

test("third-party materials are not implicitly relicensed", () => {
  assert.match(readme, /Third-party material.*original license/i);
  assert.match(docsLicense, /does not change the license.*third-party content/i);
});
