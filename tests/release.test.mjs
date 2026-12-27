import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { readdir, readFile, realpath } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = fileURLToPath(new URL("../", import.meta.url));
const names = ["create-html-presentation", "create-visual-explainer", "create-visual-report", "create-workflow-diagram"];
const allNames = [...names, "create-project-management-artifact", "create-client-decision-brief"];
const allowedFiles = [
  "examples/handouts/README.md", "examples/handouts/wedding-timeline.html", "examples/handouts/workshop-handout.html",
  ".claude-plugin/marketplace.json", ".claude-plugin/plugin.json", "docs/claude-code.md", "docs/codex.md",
  ".github/workflows/validate.yml", ".gitattributes", ".gitignore", "LICENSE", "README.md", "skills.sh.json",
  "docs/usage-and-validation.md", "examples/try-it.md",
  "examples/previews/README.md", "examples/previews/client-decision-brief.png",
  "examples/previews/weekly-status-report.png", "examples/previews/growth-decision-brief.png", "examples/previews/seat-count-explainer.png",
  "examples/previews/onboarding-pilot-deck.png",
  "examples/previews/decision-deck-before-after.png", "examples/previews/decision-deck-styles.png", "docs/decision-deck-results.md", "docs/pair-results.csv",
  "examples/previews/product-update-before-after.png", "docs/product-update-results.md",
  "examples/previews/roadmap-before-after.png", "docs/roadmap-results.md",
  "examples/previews/talk-before-after.png", "docs/talk-deck-results.md",
  "docs/doc-to-deck-results.md",
  "docs/diagram-vision.md", "examples/diagrams/checkout.webp",
  "examples/README.md", "examples/source-inputs.md",
  "examples/weekly-project-update.md", "examples/previews/portal-weekly.png",
  "examples/growth-decision-brief.html", "examples/seat-count-explainer.html",
  "examples/onboarding-pilot-deck.html", "tests/package.test.mjs",
  "tests/release.test.mjs", "tests/check-mcp-contract.mjs", "tests/scenarios.json",
  ...names.flatMap((name) => ["SKILL.md", "LICENSE", "references/share-artifacts.md"].map((file) => `skills/${name}/${file}`)),
  "tests/workflow-diagram.test.mjs",
  "tests/client-decision-brief.test.mjs",
  "examples/client-decision-brief/README.md",
  "examples/client-decision-brief/example.html",
  "examples/client-decision-brief/source-notes.txt",
  ...["recipes/_common.md", "recipes/pm-decision-deck.md", "recipes/presentation-deck.md", "recipes/product-update-deck.md", "recipes/roadmap-review-deck.md", "assets/starter.html", "scripts/check.mjs"].map((file) => `skills/create-html-presentation/${file}`),
  "tests/presentation-router.test.mjs",
  "skills/create-workflow-diagram/references/authoring.html",
  "skills/create-workflow-diagram/assets/workflow-template.html",
  ...["SKILL.md", "LICENSE", "agents/openai.yaml", "references/artifact-patterns.md", "assets/weekly-update-example.html"].map((file) => `skills/create-project-management-artifact/${file}`),
  ...["SKILL.md", "LICENSE", "agents/openai.yaml", "references/method.md", "references/evidence.md", "references/share-artifacts.md", "assets/brief.html"].map((file) => `skills/create-client-decision-brief/${file}`),
].sort();

async function filesWithin(folder, relative = "") {
  const files = [];
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    if (!relative && entry.name === ".git") continue;
    assert.equal(entry.isSymbolicLink(), false, `Do not publish a symlink: ${entry.name}`);
    const file = path.posix.join(relative, entry.name);
    if (entry.isDirectory()) files.push(...await filesWithin(path.join(folder, entry.name), file));
    else files.push(file);
  }
  return files.sort();
}

test("public release contains only the six approved packages and selected support files", async () => {
  assert.deepEqual(await filesWithin(root), allowedFiles);
});

test("Git preserves the exact bytes used in the presentation verification guide", async () => {
  const attributes = await readFile(path.join(root, ".gitattributes"), "utf8");
  const guide = await readFile(path.join(root, "docs/usage-and-validation.md"), "utf8");
  for (const file of ["scripts/check.mjs", "recipes/_common.md"]) {
    const relative = `skills/create-html-presentation/${file}`;
    assert.ok(attributes.split(/\r?\n/).includes(`${relative} text eol=lf`), relative);
    const bytes = await readFile(path.join(root, relative));
    assert.ok(guide.includes(createHash("sha256").update(bytes).digest("hex")), relative);
  }
});

test("skills.sh lists each released skill exactly once without hiding or redirecting entries", async () => {
  const config = JSON.parse(await readFile(path.join(root, "skills.sh.json"), "utf8"));
  assert.deepEqual(Object.keys(config).sort(), ["$schema", "groupings", "notGrouped"]);
  assert.equal(config.notGrouped, "bottom");
  for (const group of config.groupings) {
    assert.deepEqual(Object.keys(group).sort(), ["description", "skills", "title"]);
    assert.ok(group.title.trim() && group.description.trim());
    assert.ok(Array.isArray(group.skills) && group.skills.length > 0);
  }
  assert.deepEqual(config.groupings.flatMap(group => group.skills).sort(), [...allNames].sort());
});

test("each independently copied skill carries the full MIT notice", async () => {
  const license = await readFile(path.join(root, "LICENSE"), "utf8");
  assert.match(license, /^MIT License\n/);
  assert.match(license, /Copyright \(c\) 2026 arunai30/);
  for (const name of allNames) {
    assert.equal(await readFile(path.join(root, "skills", name, "LICENSE"), "utf8"), license);
    assert.match(await readFile(path.join(root, "skills", name, "SKILL.md"), "utf8"), /^license: MIT$/m);
  }
});

test("public documentation links resolve inside the checkout", async () => {
  const actualRoot = await realpath(root);
  for (const file of (await filesWithin(root)).filter((name) => name.endsWith(".md"))) {
    const text = await readFile(path.join(root, file), "utf8");
    for (const [, target] of text.matchAll(/\]\(([^)]+)\)/g)) {
      if (/^https?:\/\//.test(target) || target.startsWith("#")) continue;
      const resolved = await realpath(path.resolve(root, path.dirname(file), target.split("#")[0]));
      assert.ok(resolved.startsWith(`${actualRoot}${path.sep}`), `${file}: link escapes the release`);
    }
  }
});

test("public text contains no personal filesystem paths or common credential values", async () => {
  for (const file of await filesWithin(root)) {
    const text = await readFile(path.join(root, file), "utf8");
    assert.doesNotMatch(text, /(?:\/Users\/|\/home\/|\/private\/tmp\/|file:\/\/\/)/, file);
    assert.doesNotMatch(text, /(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----)/, file);
  }
});

test("review rows reproduce the historical flags and distinct deck counts", async () => {
  // This public extract uses identifiers and short labels. It has no quoted fields.
  const csv = await readFile(path.join(root, "docs/pair-results.csv"), "utf8");
  const [header, ...lines] = csv.trimEnd().split(/\r?\n/);
  assert.equal(header, "category,brief,held_out,agent,pair_number,arm,deck_id,screenshots_id,slide_count,outside_notes,broken,template,wordy,working_note,would_send_pick,better_look_pick,codex_builtin_read,run_status,plain,send_as_is,review_label");
  assert.equal(lines.length, 192);
  const fields = header.split(",");
  const sides = new Set();
  const decks = new Map();
  const rows = lines.map(line => {
    const values = line.split(",");
    assert.equal(values.length, fields.length);
    const row = Object.fromEntries(fields.map((name, i) => [name, values[i]]));
    assert.match(row.deck_id, /^[0-9a-f]{16}$/);
    assert.match(row.screenshots_id, /^[0-9a-f]{16}$/);
    assert.match(row.arm, /^(with|without)$/);
    for (const key of [...fields.slice(9, 16), "plain", "send_as_is"]) {
      assert.match(row[key], /^[01]$/, key);
    }
    const side = [row.category, row.brief, row.agent, row.pair_number, row.arm].join("/");
    assert.ok(!sides.has(side), side);
    sides.add(side);
    const facts = [row.category, row.brief, row.agent, row.arm, row.screenshots_id, row.outside_notes];
    if (decks.has(row.deck_id)) assert.deepEqual(decks.get(row.deck_id), facts);
    decks.set(row.deck_id, facts);
    return row;
  });
  assert.equal(decks.size, 186);
  for (const side of sides) assert.ok(sides.has(side.replace(/\/(with|without)$/, (_, arm) => arm === "with" ? "/without" : "/with")));
  const totals = group => {
    const unique = [...new Map(group.map(row => [row.deck_id, row])).values()];
    const flags = items => items.filter(row => row.outside_notes === "1").length;
    return [flags(group), group.length, flags(unique), unique.length];
  };
  for (const arm of ["without", "with"]) {
    const group = rows.filter(row => row.arm === arm);
    const baseline = arm === "without";
    assert.deepEqual(totals(group), baseline ? [65, 96, 60, 90] : [5, 96, 5, 96]);
    const decisions = group.filter(row => row.category === "decision-deck");
    assert.deepEqual(totals(decisions.filter(row => row.agent === "claude")), baseline ? [8, 12, 6, 9] : [3, 12, 3, 12]);
    assert.deepEqual(totals(decisions.filter(row => row.agent === "codex")), baseline ? [8, 12, 5, 9] : [2, 12, 2, 12]);
  }
  const pairs = new Map();
  for (const row of rows) {
    const id = [row.category, row.brief, row.agent, row.pair_number].join("/");
    if (!pairs.has(id)) pairs.set(id, []);
    pairs.get(id).push(row);
  }
  for (const pair of pairs.values()) {
    assert.deepEqual(pair.map(row => row.review_label).sort(), ["X", "Y"]);
    for (const key of ["better_look_pick", "would_send_pick"]) {
      assert.equal(pair.filter(row => row[key] === "1").length, 1, key);
    }
  }
  const byLabel = ["X", "Y"].map(label => {
    const group = rows.filter(row => row.review_label === label);
    return [
      group.length,
      group.filter(row => row.arm === "with").length,
      group.filter(row => row.better_look_pick === "1").length,
      group.filter(row => row.would_send_pick === "1").length,
    ];
  });
  assert.deepEqual(byLabel, [[96, 52, 70, 59], [96, 44, 26, 37]]);
  const methods = await readFile(path.join(root, "docs/decision-deck-results.md"), "utf8");
  assert.ok(methods.includes("the reviewer chose X for looks in 70 of 96 pairs and for sending in 59 of 96"));
  assert.ok(methods.includes("The skill draft carried X in 52 pairs"));
  const ready = [...pairs.values()].map(pair => pair.filter(row => row.send_as_is === "1").length);
  assert.deepEqual([0, 1, 2].map(n => ready.filter(v => v === n).length), [2, 86, 8]);
  const disagree = rows.filter(row => row.send_as_is !== row.would_send_pick);
  assert.equal(disagree.length, 12);
  assert.equal(disagree.filter(row => row.would_send_pick === "1").length, 3);
  const sparse = group => group.filter(row => row.plain === "1").length;
  assert.deepEqual(["without", "with"].map(arm => sparse(rows.filter(row => row.arm === arm))), [5, 15]);
  for (const category of ["product-update", "roadmap", "talk-deck"]) {
    const file = await readFile(path.join(root, "docs", category + "-results.md"), "utf8");
    const counts = ["claude", "codex"].flatMap(agent => ["without", "with"].map(arm =>
      sparse(rows.filter(r => r.category === category && r.agent === agent && r.arm === arm))));
    const line = file.split(/\r?\n/).find(text => text.startsWith("| Looks plain or sparse |"));
    assert.equal(line, "| Looks plain or sparse | " + counts.join(" | ") + " |", category);
  }
  // Pin the reviewed export even when a change would preserve the totals.
  assert.equal(createHash("sha256").update(csv.replaceAll("\r\n", "\n")).digest("hex"), "0cb853ad0c6d8aaa4664255135205cc1bd4456db237b3b9ae2e652f71a1e2842");
});

test("the weekly project walkthrough uses the six notes from the bundled report", async () => {
  const folder = path.join(root, "skills", "create-project-management-artifact");
  const skill = await readFile(path.join(folder, "SKILL.md"), "utf8");
  const example = await readFile(path.join(root, "examples", "weekly-project-update.md"), "utf8");
  const report = await readFile(path.join(folder, "assets", "weekly-update-example.html"), "utf8");

  assert.ok(skill.includes("https://github.com/arunai30/super-document-skills/blob/main/examples/weekly-project-update.md"));
  const notes = [...report.matchAll(/<li id="s\d+"><strong>(.*?)<\/strong> (.*?)<\/li>/g)]
    .map(([, title, text]) => title + " " + text);
  assert.equal(notes.length, 6);
  const request = example.split("```text\n")[1].split("\n```")[0];
  assert.deepEqual(request.split("\n\n").slice(1).map(note => note.replace(/\s+/g, " ")), notes);
});

test("the Claude Code catalog offers only the repository skills and tracks Git revisions", async () => {
  const manifest = async (name) => JSON.parse(await readFile(path.join(root, ".claude-plugin", name + ".json"), "utf8"));
  const catalog = await manifest("marketplace");
  const plugin = await manifest("plugin");
  assert.equal(catalog.name, "share-artifacts");
  assert.equal(plugin.name, "super-document-skills");
  assert.equal(plugin.repository, "https://github.com/arunai30/super-document-skills");
  assert.deepEqual(Object.keys(plugin).sort(), ["author", "description", "homepage", "keywords", "license", "name", "repository"]);
  assert.deepEqual(Object.keys(catalog).sort(), ["description", "name", "owner", "plugins"]);
  assert.equal(catalog.plugins.length, 1);
  const [entry] = catalog.plugins;
  assert.deepEqual(Object.keys(entry).sort(), ["description", "name", "source"]);
  assert.equal(entry.name, plugin.name);
  assert.equal(entry.source, "./");
  const guide = await readFile(path.join(root, "docs/claude-code.md"), "utf8");
  assert.ok(guide.includes(`claude plugin install ${plugin.name} --marketplace arunai30/super-document-skills --scope local`));
  assert.ok(guide.includes(`/${plugin.name}:create-html-presentation`));
  assert.ok(guide.includes(`claude plugin uninstall ${plugin.name}@${catalog.name} --scope local`));
});

test("Codex instructions use the shared catalog and distinguish plugin scope from project installs", async () => {
  const read = file => readFile(path.join(root, file), "utf8");
  const catalog = JSON.parse(await read(".claude-plugin/marketplace.json"));
  const plugin = catalog.plugins[0].name;
  const id = plugin + "@" + catalog.name;
  const guide = await read("docs/codex.md");
  const blocks = [...guide.matchAll(/```sh\n([\s\S]*?)\n```/g)].map(match => match[1].split("\n"));
  assert.deepEqual(blocks, [
    ["codex plugin marketplace add arunai30/super-document-skills",
      "codex plugin add " + id, "codex plugin list --marketplace " + catalog.name],
    ["codex plugin marketplace upgrade " + catalog.name],
    ["codex plugin remove " + id, "codex plugin marketplace remove " + catalog.name],
  ]);
  assert.ok(guide.includes(plugin + ":create-html-presentation"));
  assert.match(guide, /across projects/);
  assert.ok((await read("README.md")).includes("](docs/codex.md)"));
  assert.ok((await read("README.md")).includes("](docs/codex.md#update-the-codex-plugin)"));
  const update = guide.split("## Update the Codex plugin")[1].split("## Remove the plugin")[0];
  assert.match(update.split("```sh")[0], /back up.*outside the\s+plugin cache/i);
  const reference = await read("skills/create-html-presentation/references/share-artifacts.md");
  for (const text of [update, reference]) {
    assert.ok(text.includes('{"format":"presentation"}'));
    assert.match(text, /page .?title/);
  }
  const usage = await read("docs/usage-and-validation.md");
  assert.ok(usage.includes("](codex.md)"));
  assert.ok(usage.includes("--agent codex --skill '*' --copy"));
});

test("the deck correction uses the shipped example and opens an optional public draft", async () => {
  const read = file => readFile(path.join(root, file), "utf8");
  const examples = await read("examples/README.md");
  assert.match(await read("README.md"), /examples\/README.md#check-a-one-slide-edit/);
  const section = examples.split("### Check a one-slide edit")[1].split("\n## ")[0];
  const deck = await read("examples/onboarding-pilot-deck.html");
  const slide = deck.split('id="slide-4"')[1].split("</section>")[0];
  assert.match(slide, /5<\/dt><dd>hires reported problems with access/);
  assert.match(slide, /4<\/dt><dd>hires reported outdated documentation/);
  assert.match(slide, /between five and nine/);
  const challenge = section.split("<details>")[0];
  assert.match(challenge, /24 hires/);
  assert.doesNotMatch(challenge, /eleven|\b11\b/i);
  const answer = section.split("<summary>Check the answer</summary>")[1].split("</details>")[0];
  assert.match(answer, /Six to eleven people/);
  const edits = [...answer.matchAll(/Replace `([^`]+)` with `([^`]+)`/g)];
  assert.equal(edits.length, 2);
  let corrected = deck;
  for (const [, before, after] of edits) {
    assert.equal(deck.split(before).length, 2);
    assert.ok(slide.includes(before));
    corrected = corrected.replace(before, after);
  }
  assert.match(corrected, /6<\/dt><dd>hires reported outdated documentation/);
  assert.match(corrected, /between six and eleven/);
  assert.match(section, /optional public GitHub issue draft/);
  const issue = new URL(section.match(/\[Tell us what happened\]\(([^)]+)\)/)[1]);
  assert.equal(issue.origin + issue.pathname, "https://github.com/arunai30/super-document-skills/issues/new");
  assert.deepEqual([...issue.searchParams.keys()], ["title", "body"]);
  assert.match(issue.searchParams.get("body"), /^Public issue.*No files, links, names or client details/);
});
