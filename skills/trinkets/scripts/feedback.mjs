// Local journal and offline GitHub form preparation. No network or credentials.
import { appendFileSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = ".trinkets";
const dir = join(root, "feedback");
const cases = ["repro", "control", "transfer"];
const validId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const text = value => typeof value === "string" && value.trim().length > 0;
const print = value => console.log(JSON.stringify(value, null, 2));
const digest = value => createHash("sha256").update(JSON.stringify(value)).digest("hex");

function check(condition, message) {
  if (!condition) throw new Error(message);
}

function checkPaths(...files) {
  for (const path of [root, dir, ...files]) {
    check(!lstatSync(path, { throwIfNoEntry: false })?.isSymbolicLink(), "Refusing a symlink at " + path);
  }
}

function prepareJournal() {
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const ignore = join(dir, ".gitignore");
  if (!existsSync(ignore)) writeFileSync(ignore, "*\n", { flag: "wx" });
}

function paths(id) {
  check(validId.test(id) && id.length <= 64, "Use a short lowercase slug.");
  const draft = join(dir, id + ".json");
  const log = join(dir, id + ".jsonl");
  checkPaths(draft, log);
  const bundled = fileURLToPath(new URL("../evals/" + id + ".json", import.meta.url));
  return { draft, log, bundled };
}

function readSpec({ draft, bundled }) {
  const spec = JSON.parse(readFileSync(existsSync(draft) ? draft : bundled, "utf8"));
  check(text(spec.observation) && text(spec.lesson), "Fill in the observation and lesson.");
  return spec;
}

function proposal(spec, command, args) {
  // Only these two fields are eligible. Even the local ID can identify a client.
  const problem = spec.observation.trim();
  const rule = spec.lesson.trim();
  const sentence = rule.replace(/\s+/g, " ").split(/(?<=[.!?])\s|(?<=[。！？])/u)[0];
  const title = "[Lesson] " + (sentence.length > 90
    ? Array.from(sentence).slice(0, 89).join("").replace(/\s+\S*$/, "") + "…"
    : sentence);
  const fields = { title, problem, rule };
  const revision = digest(fields);
  if (command === "preview") return print({ fields, revision });
  check(args.length === 2 && args[0] === "--reviewed" && args[1] === revision,
    "Preview this revision and get consent for the public form first.");
  const form = new URL("https://github.com/j4yke/trinkets/issues/new");
  form.search = new URLSearchParams({ template: "lesson.yml", ...fields }).toString();
  check(form.href.length <= 2000, "Shorten the proposal or use the blank lesson form.");
  console.log(form.href);
}

function read(id) {
  const files = paths(id);
  const { log } = files;
  const spec = readSpec(files);
  for (const name of cases) {
    const entry = spec.cases?.[name];
    check(text(entry?.prompt) && text(entry.check), "Complete the prompt and check for " + name);
  }
  check(new Set(cases.map(name => spec.cases[name].prompt.trim())).size === cases.length,
    "Use distinct prompts for the three cases.");
  const version = digest(spec);
  let results = {};
  let approved = false;
  const history = existsSync(log) ? readFileSync(log, "utf8").trim().split("\n").filter(Boolean) : [];
  for (const line of history) {
    const event = JSON.parse(line);
    if (event.version !== version) {
      results = {};
      approved = false;
      continue;
    }
    if (event.action === "record" && cases.includes(event.name)) {
      results[event.name] = { verdict: event.verdict, evidence: event.evidence };
    }
    approved = event.action === "approve";
  }
  const passed = cases.every(name => results[name]?.verdict === "pass" && text(results[name].evidence));
  return { id, spec, version, results, passed, approved: approved && passed };
}

function main([command, id, ...args]) {
  if (command === "lessons") {
    checkPaths();
    const files = existsSync(dir) ? readdirSync(dir) : [];
    const lessons = [];
    for (const name of files.filter(file => file.endsWith(".jsonl")).sort()) {
      try {
        const entry = read(name.slice(0, -6));
        if (entry.approved) lessons.push({ id: entry.id, lesson: entry.spec.lesson });
      } catch {
        console.error("Skipping an unreadable feedback record:", name);
      }
    }
    return print(lessons);
  }

  check(id && ["new", "preview", "form", "prompts", "record", "status", "approve", "revoke"].includes(command),
    "Use lessons, or new|preview|form|prompts|record|status|approve|revoke with a case ID.");
  const files = paths(id);
  const { draft, log, bundled } = files;
  if (command === "preview" || command === "form") return proposal(readSpec(files), command, args);
  if (command === "new") {
    check(!existsSync(bundled), "This eval already ships with the skill. Pick a new ID.");
    prepareJournal();
    const spec = { observation: "", lesson: "", cases: Object.fromEntries(
      cases.map(name => [name, { prompt: "", check: "" }])) };
    writeFileSync(draft, JSON.stringify(spec, null, 2) + "\n", { flag: "wx", mode: 0o600 });
    return console.log(draft);
  }

  const entry = read(id);
  if (command === "prompts") return print(cases.map(name => entry.spec.cases[name].prompt));
  if (command === "status") return print(entry);

  const event = { action: command, version: entry.version, at: new Date().toISOString() };
  if (command === "record") {
    const [name, verdict, evidence] = args;
    check(args.length === 3 && cases.includes(name) && ["pass", "fail"].includes(verdict) && text(evidence),
      'Use record ID repro|control|transfer pass|fail "observed evidence".');
    Object.assign(event, { name, verdict, evidence });
  } else if (command === "approve") {
    check(entry.passed, "All three cases must pass with evidence for the current revision.");
    check(args[0] === "--reviewed", "Get human approval before using --reviewed.");
  }
  prepareJournal();
  appendFileSync(log, JSON.stringify(event) + "\n", { mode: 0o600 });
  print(read(id));
}

try {
  main(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
