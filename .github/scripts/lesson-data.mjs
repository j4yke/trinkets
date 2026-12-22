// Only owner-reviewed, single-line drawing guidance can enter a release.
// Never interpolate text from issue titles, bodies or contributor comments.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { execFileSync } from "node:child_process";

export const cases = ["repro", "control", "transfer"];
export const marker = "### Trinkets release review";
export const hash = value => createHash("sha256").update(JSON.stringify(value)).digest("hex");
export const issueHash = issue => hash([issue.number, issue.title, issue.body]);
const sections = ["Find the action", "Choose a viewpoint", "Build the object", "Choose a motion technique", "Deliver and inspect"];
const field = value => {
  assert(typeof value === "string" && value.trim() && value.length <= 600, "Expected concise drawing guidance");
  assert(!/[\p{C}\p{Zl}\p{Zp}<>`{}[\]\\@]|https?:|www\.|(?:^|\s)(?:~?\/|[A-Z]:\\)/iu.test(value),
    "Use plain text without links, paths, markup or control characters");
  return value.trim();
};

export function validate(input) {
  assert(typeof input.id === "string" && /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(input.id) && input.id.length <= 64, "Invalid lesson ID");
  assert(sections.includes(input.section), "Unknown SKILL.md section");
  assert(/^[a-f0-9]{64}$/.test(input.issueHash), "Missing issue revision");
  assert.deepEqual(input.passed, cases, "Three passing cases required");
  const spec = { observation: field(input.spec.observation), lesson: field(input.spec.lesson), cases: {} };
  for (const name of cases) {
    const entry = input.spec.cases[name];
    spec.cases[name] = { prompt: field(entry.prompt), check: field(entry.check) };
  }
  assert.equal(new Set(cases.map(k => spec.cases[k].prompt)).size, 3, "Use distinct prompts");
  return { id: input.id, section: input.section, issueHash: input.issueHash, passed: cases, spec };
}

export function fromReview(issue, events, comments, owner, replay = false) {
  assert(issue.state === "open" && !issue.pull_request, "Expected an open issue");
  assert.deepEqual(issue.labels.map(l => l.name).filter(l => l.startsWith("lesson:")), ["lesson:approved"],
    "Wait for owner approval and review label cleanup");
  const approval = events.filter(e => e.label?.name === "lesson:approved").at(-1);
  assert(approval?.event === "labeled" && approval.actor.id === owner, "Owner approval is missing");
  const note = comments.filter(c => c.user.id === owner && c.body.split(/\r?\n/, 1)[0] === marker).at(-1);
  assert(note, "Missing owner review. Generate the release review before approving.");
  // A manual catch-up can supply a later record for an already reviewed rule.
  const json = note.body.match(/^```json\r?\n([\s\S]*?)\r?\n```/m);
  assert(json, "Review must include a JSON record");
  const data = validate(JSON.parse(json[1]));
  assert.equal(data.issueHash, issueHash(issue), "Issue changed after testing");
  if (note.updated_at > approval.created_at) {
    assert(replay && comments.some(c => c.user.id === owner && c.updated_at <= approval.created_at &&
      c.body.includes(data.spec.lesson)), "Review changed. Test and approve the revision again.");
  }
  const branch = 'codex/lesson-' + issue.number + '-' + approval.id + '-' + hash(data).slice(0, 12);
  return { ...data, branch, number: issue.number, comment: note.id };
}

export function applyLesson(root, data) {
  const file = resolve(root, "SKILL.md");
  const evalFile = resolve(root, "evals", data.id + ".json");
  const source = readFileSync(file, "utf8");
  const heading = "\n## " + data.section + "\n";
  const start = source.indexOf(heading);
  assert(start >= 0, "Missing target heading");
  const end = source.indexOf("\n## ", start + heading.length);
  assert(end > start, "Missing next heading");
  assert(!source.includes(data.spec.lesson) && !existsSync(evalFile), "Lesson already exists");
  const result = source.slice(0, end) + "\n" + data.spec.lesson + "\n\n" + source.slice(end + 1);
  writeFileSync(evalFile, JSON.stringify(data.spec, null, 2) + "\n", { flag: "wx" });
  writeFileSync(file, result);
}

export function verifySkill(root, data) {
  const source = readFileSync(resolve(root, "SKILL.md"), "utf8");
  const section = source.split("\n## " + data.section + "\n")[1]?.split("\n## ")[0];
  assert(section?.split("\n").includes(data.spec.lesson), "Reviewed lesson missing from installed skill");
  assert.deepEqual(JSON.parse(readFileSync(resolve(root, "evals", data.id + ".json"))), data.spec,
    "Installed eval differs from the reviewed case");
}

export function checkExamples(root) {
  const helper = resolve(root, "scripts/feedback.mjs");
  const run = (...args) => JSON.parse(execFileSync(process.execPath, [helper, ...args], {
    cwd: resolve(root), encoding: "utf8", env: { PATH: process.env.PATH },
  }));
  const files = readdirSync(resolve(root, "evals")).filter(s => s.endsWith(".json"));
  assert(files.includes("coffee-handle.json"));
  for (const file of files) {
    const id = file.slice(0, -5);
    const spec = JSON.parse(readFileSync(resolve(root, "evals", file)));
    assert.deepEqual(run("prompts", id), cases.map(k => spec.cases[k].prompt));
    assert.equal(run("preview", id).fields.rule, spec.lesson);
    console.error("Verified bundled example " + id);
  }
  assert.deepEqual(run("lessons"), [], "Unexpected local journal");
}
