// All GitHub paths come from numeric IDs, generated branch names or fixed constants.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, appendFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { applyLesson, checkExamples, fromReview, verifySkill } from "./lesson-data.mjs";

const repo = "j4yke/trinkets";
const root = "skills/trinkets";
const owner = 88525844;
const integer = raw => {
  assert(/^[1-9]\d*$/.test(raw) && Number.isSafeInteger(+raw), "Invalid issue or pull request number");
  return +raw;
};
function api(method, path, body) {
  const args = ["api", "--method", method, "repos/" + repo + path];
  if (body) args.push("--input", "-");
  const output = execFileSync("gh", args, { input: JSON.stringify(body), encoding: "utf8" });
  return output ? JSON.parse(output) : null;
}
function pages(path) {
  return JSON.parse(execFileSync("gh", ["api", "--paginate", "--slurp",
    "repos/" + repo + path + "?per_page=100"], { encoding: "utf8" })).flat();
}

function reviewed(number, replay) {
  const path = "/issues/" + integer(number);
  const events = pages(path + "/events");
  const comments = pages(path + "/comments");
  return fromReview(api("GET", path), events, comments, owner, replay);
}

export function createDraft(data, sha, request, recheck, skillRoot = root) {
  const { branch, number, id } = data;
  const prs = request("GET", "/pulls?state=all&head=j4yke:" + branch + "&base=main");
  if (prs.length) {
    assert(prs[0].state === "open", "This approval already had a closed PR. Review again before retrying.");
    return prs[0].html_url;
  }
  applyLesson(skillRoot, data);
  verifySkill(skillRoot, data);
  checkExamples(skillRoot);
  const paths = ["SKILL.md", "evals/" + id + ".json"];
  const base = request("GET", "/git/commits/" + sha);
  const tree = request("POST", "/git/trees", {
    base_tree: base.tree.sha,
    tree: paths.map(path => ({
      path: root + "/" + path, mode: "100644", type: "blob", content: readFileSync(skillRoot + "/" + path, "utf8"),
    })),
  });
  const title = "Teach Trinkets " + id.replaceAll("-", " ");
  const ref = "refs/heads/" + branch;
  const existing = request("GET", "/git/matching-refs/heads/" + branch).find(r => r.ref === ref);
  if (existing) {
    const previous = request("GET", "/git/commits/" + existing.object.sha);
    assert.equal(previous.tree.sha, tree.sha, "Branch changed. Refusing to overwrite it.");
  } else {
    const commit = request("POST", "/git/commits", { message: title, tree: tree.sha, parents: [sha] });
    request("POST", "/git/refs", { ref, sha: commit.sha });
  }
  assert.equal(recheck().branch, branch, "Approval changed while preparing the draft");
  return request("POST", "/pulls", {
    base: "main", head: branch, draft: true, title,
    body: [
      "Refs #" + number + " · [Reviewed cases](https://github.com/" + repo + "/issues/" + number + "#issuecomment-" + data.comment + ")",
      "Adds the reviewed rule to **" + data.section + "** and bundles the " + id + " example.",
      "The bundled prompts and feedback helper passed validation. Review both changed files before merging.",
      "After merge, the release workflow checks a clean public installation before closing the issue.",
    ].join("\n\n"),
  }).html_url;
}

export function validatePull(pr, load, merged) {
  assert(pr.base.repo.full_name === repo && pr.base.ref === "main" && pr.head.repo?.full_name === repo);
  assert.equal(pr.user.login, "github-actions[bot]");
  assert(merged ? pr.merged : pr.state === "open" && pr.draft);
  const match = /^codex\/lesson-(\d+)-\d+-[a-f0-9]{12}$/.exec(pr.head.ref);
  assert(match, "Unexpected branch");
  const data = load(integer(match[1]), true);
  assert.equal(pr.head.ref, data.branch, "Approval no longer matches the PR");
  return data;
}

export function ship(data, request) {
  const path = "/issues/" + data.number;
  request("POST", path + "/labels", { labels: ["lesson:shipped"] });
  request("DELETE", path + "/labels/lesson%3Aapproved");
  request("PATCH", path, { state: "closed", state_reason: "completed" });
}

function main([mode, arg]) {
  assert.equal(process.env.GITHUB_REPOSITORY, repo);
  const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH));
  const manual = process.env.GITHUB_EVENT_NAME === "workflow_dispatch";
  if (manual) assert(event.sender.id === owner && process.env.GITHUB_REF === "refs/heads/main");
  if (mode === "draft") {
    if (!manual) assert(event.sender.id === owner && event.action === "labeled" && event.label.name === "lesson:approved");
    const number = integer(manual ? event.inputs.issue : event.issue.number);
    const reload = () => reviewed(number, manual);
    const url = createDraft(reload(), process.env.GITHUB_SHA, api, reload);
    console.log(url);
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, "Draft PR " + url + "\n");
    return;
  }
  assert(["verify", "finish"].includes(mode));
  const pr = api("GET", "/pulls/" + integer(manual ? event.inputs.pr : event.number));
  const data = validatePull(pr, reviewed, !manual);
  if (mode === "verify") {
    verifySkill(arg, data);
    checkExamples(arg);
    console.log("Verified clean installation for issue #" + data.number);
    appendFileSync(process.env.GITHUB_OUTPUT, "branch=" + data.branch + "\n");
  } else {
    assert(!manual && event.pull_request.merged && arg === data.branch, "Missing successful verification");
    assert.equal(event.pull_request.merge_commit_sha, pr.merge_commit_sha);
    verifySkill(root, data);
    ship(data, api);
  }
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) main(process.argv.slice(2));
