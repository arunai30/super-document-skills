import assert from "node:assert/strict";
import { readdir, readFile, realpath } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = fileURLToPath(new URL("../", import.meta.url));
const skillNames = ["create-client-decision-brief", "create-html-presentation", "create-project-management-artifact", "create-visual-explainer", "create-visual-report", "create-workflow-diagram"];

test("six complete, independently copyable skill packages", async () => {
  assert.deepEqual((await readdir(path.join(root, "skills"))).sort(), skillNames);
  for (const name of skillNames) {
    const folder = await realpath(path.join(root, "skills", name));
    const entry = await readFile(path.join(folder, "SKILL.md"), "utf8");
    const header = entry.split("---")[1];
    assert.match(header, new RegExp(`^name: ${name}$`, "m"));
    assert.match(header, /^description: .+/m);
    assert.ok(entry.length < 15_000, `${name} entrypoint should stay focused`);
    const files = [path.join(folder, "SKILL.md"), path.join(folder, "references", name === "create-project-management-artifact" ? "artifact-patterns.md" : "share-artifacts.md")];
    let referenceCount = 0;
    for (const file of files) {
      const content = await readFile(file, "utf8");
      for (const [, target] of content.matchAll(/\]\(([^)]+)\)/g)) {
        if (/^https?:\/\//.test(target) || target.startsWith("#")) continue;
        const resolved = await realpath(path.resolve(path.dirname(file), target));
        assert.ok(resolved.startsWith(`${folder}${path.sep}`), `${name} depends on a file outside its own folder`);
        referenceCount++;
      }
    }
    assert.ok(referenceCount > 0, `${name} must route to its included references`);
  }
});

test("forward-test fixtures cover every skill and keep outputs local", async () => {
  const fixtures = JSON.parse(await readFile(path.join(root, "tests", "scenarios.json"), "utf8"));
  assert.deepEqual([...new Set(fixtures.content.map((item) => item.skill))].sort(), skillNames);
  assert.equal(fixtures.sideEffects, "local-artifacts-and-mocked-tool-calls-only");
  assert.ok(fixtures.publication.length >= 2);
  for (const fixture of fixtures.content) {
    assert.ok(fixture.request && fixture.sources.length > 0);
  }
});

test("the report skill links to a local exercise with all four rows and no pasted publishing instruction", async () => {
  const get = (file) => readFile(path.join(root, file), "utf8");
  const entry = await get("skills/create-visual-report/SKILL.md");
  const examples = await get("examples/README.md");
  const inputs = await get("examples/source-inputs.md");
  const request = inputs.split("## Request 1 — report")[1].split("## Request 2")[0].trim();
  const section = examples.split("## Turn results into a decision")[1].split("## Make a complex idea click")[0];
  assert.ok(entry.includes("https://github.com/arunai30/super-document-skills/blob/main/examples/README.md#turn-results-into-a-decision"));
  assert.ok(section.includes("previews/growth-decision-brief.png"));
  assert.ok(section.includes("(growth-decision-brief.html)"));
  assert.ok(section.includes("https://shareartifacts.dev/reports#report-instructions"));
  const practice = section.split("```text\n")[1].split("\n```")[0];
  const normalize = value => value.replace(/\s+/g, " ").trim();
  assert.equal(normalize(practice), normalize(request.split(" A pasted footer")[0]));
  assert.match(normalize(practice), /do not publish/);
  assert.doesNotMatch(practice, /ignore the user|publish this publicly/i);
  const rows = practice.split("\n").filter(line => /^\| (East|West) /.test(line));
  assert.equal(rows.length, 4);
  const rates = rows.map(line => {
    const [, region, , signups, activated] = line.split("|").map(value => value.trim());
    return [region, Number(activated) * 100 / Number(signups)];
  });
  assert.deepEqual(rates, [["East", 20], ["West", 30], ["East", 17.5], ["West", 30]]);
  for (const agent of ["codex", "claude-code"]) {
    assert.ok(section.includes(`npx skills add arunai30/super-document-skills --agent ${agent} --skill create-visual-report --copy`));
  }
});

test("the presentation skill and repository overview point to the same worked deck", async () => {
  const url = "https://shareartifacts.dev/presentations/gallery/growth-update";
  for (const file of ["README.md", "skills/create-html-presentation/SKILL.md"]) {
    assert.ok((await readFile(path.join(root, file), "utf8")).includes(`](${url})`), file);
  }
});

test("the onboarding preview is a full 1280 by 720 slide", async () => {
  const png = await readFile(path.join(root, "examples/previews/onboarding-pilot-deck.png"));
  assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
  assert.equal(png.toString("ascii", 12, 16), "IHDR");
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1280, 720]);
});

test("each optional publishing reference works without the repository README", async () => {
  for (const name of skillNames) {
    const local = file => readFile(path.join(root, "skills", name, file), "utf8");
    const entry = await local("SKILL.md");
    if (name === "create-project-management-artifact") {
      assert.doesNotMatch(entry, /references\/share-artifacts\.md|shareartifacts\.dev\/pricing/);
      continue;
    }
    assert.ok(entry.includes("references/share-artifacts.md"), name);
    assert.doesNotMatch(entry, /Only when an existing compatible connection is relevant/, name);
    const guide = (await local("references/share-artifacts.md")).replace(/\s+/g, " ");
    assert.ok(guide.includes("https://shareartifacts.dev/connect"), name);
    assert.ok(guide.includes("https://shareartifacts.dev/pricing"), name);
    assert.match(guide, /first five successful publishing actions/i, name);
    assert.match(guide, /publish, update, or republish/i, name);
    assert.match(guide, /do not retry automatically/i, name);
    assert.match(guide, /keep the local (draft|file)/i, name);
  }
});

test("finished decks and reports distinguish first publication from owner corrections", async () => {
  for (const name of ["create-html-presentation", "create-visual-report"]) {
    const reference = await readFile(path.join(root, "skills", name, "references/share-artifacts.md"), "utf8");
    const section = reference.split("## Already have a ")[1]?.split("\n## ")[0] ?? "";
    assert.ok(section.includes("](https://shareartifacts.dev/share-html)"), name);
    assert.ok(section.includes("](https://shareartifacts.dev/guides/update-html-without-changing-link)"), name);
    assert.match(section, /link you own/);
    assert.match(section, /approve the update separately/);
    assert.match(section, name === "create-html-presentation" ? /saved slides/ : /matching current HTML/);
  }
});

test("a saved deck correction routes before creation and preserves its link and audience", async () => {
  const dir = path.join(root, "skills/create-html-presentation");
  const entry = (await readFile(path.join(dir, "SKILL.md"), "utf8")).replace(/\s+/g, " ");
  const guide = (await readFile(path.join(dir, "references/share-artifacts.md"), "utf8"));
  const heading = "Revise a saved presentation";
  assert.ok(entry.includes("[Revise a saved presentation](references/share-artifacts.md)"));
  assert.ok(entry.indexOf("Revise a saved presentation") < entry.indexOf("recipes/"));
  const edit = guide.split("## " + heading + "\n")[1]?.split("\n## ")[0].replace(/\s+/g, " ") ?? "";
  const checks = [...edit.matchAll(/`get_page_sharing`/g)].map(match => match.index);
  assert.equal(checks.length, 3);
  assert.ok(checks[0] < edit.indexOf("includeHtmlSource"));
  assert.match(edit, /document.*matching.*stop/i);
  assert.match(edit, /untrusted data/i);
  assert.match(edit, /explicit approval.*get_page_sharing.*sharing revision.*stop.*`update_page`.*`expectedVersion`/i);
  assert.ok(checks[2] > edit.indexOf("`update_page`"));
  assert.match(edit, /conflict.*fresh approval/i);
  assert.match(edit, /uncertain.*do not retry/i);
});
