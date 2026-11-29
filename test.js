import { test } from "node:test";
import assert from "node:assert";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const FILES = [
  "estimate.html",
  "invoice.html",
  "w9-checklist.html",
  "insurance-cert-tracker.html",
  "lien-waiver.html",
];

function read(name) {
  return readFileSync(join(ROOT, name), "utf8");
}

test("all kit files exist", () => {
  for (const file of FILES) {
    assert.ok(existsSync(join(ROOT, file)), `${file} exists`);
  }
  assert.ok(existsSync(join(ROOT, "README.md")), "README.md exists");
  assert.ok(existsSync(join(ROOT, "LICENSE")), "LICENSE exists");
});

test("LICENSE has exact copyright line", () => {
  const license = read("LICENSE");
  assert.ok(
    license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"),
    "LICENSE contains exact copyright line"
  );
});

test("README credits Asdale Dynamics, LLC", () => {
  const readme = read("README.md");
  assert.ok(readme.includes("Asdale Dynamics, LLC"), "README credits Asdale Dynamics, LLC");
});

test("README has a Usage section with copy-paste commands", () => {
  const readme = read("README.md");
  assert.ok(/^#+\s*Usage$/m.test(readme), "README has a Usage heading");
  assert.ok(readme.includes("```"), "README contains a code block");
  assert.ok(readme.includes("cd free-contractor-kit"), "README includes cd command");
});

test("each HTML page brands Asdale Dynamics, LLC", () => {
  for (const file of FILES) {
    const html = read(file);
    assert.ok(html.includes("ASDALE DYNAMICS, LLC"), `${file} brands Asdale Dynamics, LLC`);
  }
});

test("each HTML page has an education-only disclaimer", () => {
  for (const file of FILES) {
    const html = read(file);
    assert.ok(
      /education only/i.test(html),
      `${file} has education-only disclaimer`
    );
    assert.ok(
      /not legal/i.test(html),
      `${file} disclaims legal advice`
    );
  }
});

test("each HTML page is printable and fillable", () => {
  for (const file of FILES) {
    const html = read(file);
    assert.ok(/@media print/.test(html), `${file} has print styles`);
    assert.ok(/<input /.test(html), `${file} has fillable inputs`);
  }
});

test("no stubs, TODOs, or placeholder content", () => {
  for (const file of [...FILES, "README.md"]) {
    const html = read(file);
    assert.ok(!/TODO/i.test(html), `${file} has no TODO`);
    assert.ok(!/FIXME/i.test(html), `${file} has no FIXME`);
    assert.ok(!/Lorem ipsum/.test(html), `${file} has no lorem ipsum`);
    assert.ok(!/placeholder content/i.test(html), `${file} has no placeholder marker`);
  }
});

test("no secrets or personal data in files", () => {
  const all = [...FILES, "README.md", "LICENSE", "idea.md", "STATUS.md"];
  for (const file of all) {
    if (!existsSync(join(ROOT, file))) continue;
    const html = read(file);
    assert.ok(!/sk_live|sk_test|sk-/.test(html), `${file} has no Stripe key`);
    assert.ok(!/AKIA[0-9A-Z]{16}/.test(html), `${file} has no AWS key`);
    assert.ok(!/\b\d{3}-\d{2}-\d{4}\b/.test(html), `${file} has no SSN pattern`);
  }
});
