// Only the default branch runs this handler. Issue text is never evaluated,
// written to logs, or copied into the skill.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const stages = ["proposed", "testing", "approved", "shipped", "declined"].map(s => "lesson:" + s);
const proposed = stages[0];

export async function review(event, request) {
  const { action, issue, sender, repository, label } = event;
  if (issue.pull_request || !Number.isSafeInteger(issue.number)) return;
  if (action === "labeled" && !stages.includes(label.name)) return;
  const path = "/issues/" + issue.number;
  const current = await request("GET", path);
  if (current.state !== "open" || current.title !== issue.title || current.body !== issue.body) return;
  const labels = current.labels.map(l => l.name).filter(name => stages.includes(name));
  const remove = name => request("DELETE", path + "/labels/" + encodeURIComponent(name));
  let next = proposed;
  if (action === "labeled") {
    if (!labels.includes(label.name)) return;
    next = label.name;
    if (next !== proposed && sender.id !== repository.owner.id) {
      await remove(next);
      if (labels.length === 1) await request("POST", path + "/labels", { labels: [proposed] });
      return;
    }
  } else if (action === "edited" || action === "reopened") {
    if (!labels.length) return;
    if (action === "edited" && !event.changes?.title && !event.changes?.body) return;
  } else {
    return;
  }

  if (!labels.includes(next)) await request("POST", path + "/labels", { labels: [next] });
  for (const name of labels) {
    if (name !== next) await remove(name);
  }
  if (next === "lesson:shipped" || next === "lesson:declined") {
    await request("PATCH", path, {
      state: "closed", state_reason: next === "lesson:shipped" ? "completed" : "not_planned",
    });
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"));
  await review(event, async (method, path, body) => {
    const response = await fetch("https://api.github.com/repos/j4yke/trinkets" + path, {
      method, redirect: "error",
      headers: {
        Authorization: "Bearer " + process.env.GH_TOKEN,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    if (!response.ok) throw Error(method + " " + path + " failed with " + response.status);
    if (method === "GET") return response.json();
  });
}
