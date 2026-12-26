import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile, realpath } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const folder = fileURLToPath(new URL("../skills/create-html-presentation/", import.meta.url));
const read = (file) => readFile(path.join(folder, file), "utf8");
const links = (text) => [...text.matchAll(/\]\(([^)#]+)\)/g)].map(([, target]) => target).filter((target) => !/^https?:\/\//.test(target));

test("the presentation router names every recipe it bundles, and each recipe's links stay inside the skill", async () => {
  const router = await read("SKILL.md");
  const recipes = links(router).filter((target) => target.startsWith("recipes/"));
  assert.deepEqual([...new Set(recipes)].sort(), ["recipes/_common.md", "recipes/pm-decision-deck.md", "recipes/presentation-deck.md", "recipes/product-update-deck.md", "recipes/roadmap-review-deck.md"]);
  const root = await realpath(folder);
  for (const recipe of recipes) {
    for (const target of links(await read(recipe))) {
      const resolved = await realpath(path.resolve(folder, path.dirname(recipe), target));
      assert.ok(resolved.startsWith(`${root}${path.sep}`), `${recipe} links outside the skill: ${target}`);
    }
  }
});

test("the decision-deck starter keeps the presentation contract and the frame-and-stage layout", async () => {
  const starter = await read("assets/starter.html");
  assert.equal(starter.match(/<main class="share-presentation[ "]/g).length, 1);
  const slides = [...starter.matchAll(/<section class="share-slide" id="slide-(\d+)" aria-labelledby="(s\d+)">/g)];
  assert.deepEqual(slides.map(([, n]) => Number(n)), slides.map((_, i) => i + 1));
  for (const [, , heading] of slides) assert.match(starter, new RegExp(`<h[12] id="${heading}">`));
  assert.equal(starter.match(/<div class="stage[ "]/g).length, slides.length);
  // Stage spacing relies on flex children. Its spacers occupy cells in a grid.
  assert.match(starter, /<div class="stage"><div class="split">/);
  assert.doesNotMatch(starter, /class="[^"]*\bstage\s+(?:split|cols|steps)\b/);
  assert.match(await read("recipes/_common.md"), /Nest the grid inside/);
  // Leave scroll room after the last counter without adding a printed page.
  assert.ok(starter.includes("@media screen{main.share-presentation{padding-bottom:64px}}"));
  assert.doesNotMatch(starter, /<script|<iframe|<form|https?:\/\//i);
});

test("the bundled checker parses and has no install-time dependencies", async () => {
  execFileSync(process.execPath, ["--check", path.join(folder, "scripts/check.mjs")]);
  for (const [, specifier] of (await read("scripts/check.mjs")).matchAll(/^import .* from "([^"]+)"/gm)) assert.match(specifier, /^node:/);
});

test("each static deck check preserves existing files and blocks deck code and network resources", { timeout: 60000 }, async (t) => {
  const { execFile } = await import("node:child_process");
  const { mkdir, mkdtemp, readdir, rm, writeFile } = await import("node:fs/promises");
  const { tmpdir } = await import("node:os");
  const { createServer } = await import("node:http");
  const { promisify } = await import("node:util");
  const dir = await mkdtemp(path.join(tmpdir(), "deck-test-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const requests = [];
  const server = createServer((req, res) => {
    requests.push(req.url);
    res.end();
  });
  await new Promise((resolve, reject) => server.on("error", reject).listen(0, "127.0.0.1", resolve));
  t.after(() => server.close());
  const deck = path.join(dir, "deck.html");
  const previous = path.join(dir, "_check");
  await mkdir(previous);
  const existing = path.join(previous, "slide-01.png");
  await writeFile(existing, "user file");
  const starter = await read("assets/starter.html");
  const fixture = starter.replace("</body>", `
    <script>document.querySelector("main").remove()</script>
    <img hidden src="http://127.0.0.1:${server.address().port}/fixture" onerror="document.querySelector('main').remove()">
    <style>@media(max-width:400px){body{min-width:800px}}</style></body>`);
  assert.notEqual(fixture, starter);
  const run = async (html, ...flags) => {
    await writeFile(deck, html);
    let result;
    try {
      result = await promisify(execFile)(process.execPath, [path.join(folder, "scripts/check.mjs"), deck, ...flags], { timeout: 25000 });
    } catch (error) {
      if (error.code === 3 && !process.env.CI && !process.env.CHROME_PATH) {
        t.skip("Chrome not available. Set CHROME_PATH to require the rendering test.");
        return;
      }
      // The starter intentionally contains placeholder copy and can produce warnings.
      if (error.code !== 1) throw error;
      result = error;
    }
    const out = result.stdout;
    assert.match(out, /6 slides checked at 1280px and 390px/);
    assert.equal(await readFile(existing, "utf8"), "user file");
    assert.equal(await readFile(deck, "utf8"), html);
    const shots = out.match(/Screenshots: (.+)\/ \(slide-01\.png,/)[1];
    assert.equal(path.dirname(shots), dir);
    const files = await readdir(shots);
    assert.equal(files.length, 6);
    const first = await readFile(path.join(shots, "slide-01.png"));
    assert.equal(first.readUInt32BE(16), 1280);
    return { out, shots, first };
  };
  const before = await run(starter);
  if (!before) return;
  const labels = starter
    .replace('aria-labelledby="s1"', '')
    .replace('aria-labelledby="s2"', 'aria-labelledby="missing"')
    .replace('aria-labelledby="s3"', 'aria-labelledby="s2"')
    .replace('aria-labelledby="s4"', 'aria-labelledby="slide-4"')
    .replace('</body>', '<span id="s5"></span></body>');
  const offline = await run(labels);
  assert.doesNotMatch(offline.out, /aria-labelledby/);
  const sharing = await run(labels, "--for-sharing");
  assert.match(sharing.out, /Checking slide labels for sharing/);
  assert.deepEqual([...sharing.out.matchAll(/slide (\d+): set aria-labelledby/g)].map(m => m[1]), ["1", "2", "3", "4", "5"]);
  const after = await run(fixture);
  assert.ok(after);
  assert.match(after.out, /contains 1 script element/);
  assert.match(after.out, /phone \(390px\): the page scrolls sideways/);
  assert.deepEqual(requests, []);
  assert.notEqual(before.shots, after.shots);
  assert.deepEqual(await readFile(path.join(before.shots, "slide-01.png")), before.first);
  assert.deepEqual(after.first, before.first);
});

test("the worked onboarding deck passes the published presentation checker", { timeout: 40000 }, async t => {
  const { execFile } = await import("node:child_process");
  const { copyFile, mkdtemp, rm } = await import("node:fs/promises");
  const { tmpdir } = await import("node:os");
  const { promisify } = await import("node:util");
  const dir = await mkdtemp(path.join(tmpdir(), "deck-example-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const deck = path.join(dir, "onboarding-pilot-deck.html");
  await copyFile(new URL("../examples/onboarding-pilot-deck.html", import.meta.url), deck);

  try {
    const { stdout } = await promisify(execFile)(process.execPath, [path.join(folder, "scripts/check.mjs"), deck], {
      cwd: dir, timeout: 35000,
    });
    assert.match(stdout, /^5 slides checked at 1280px and 390px/);
    assert.match(stdout, /No problems found by the script/);
  } catch (error) {
    if (error.code === 3 && !process.env.CI && !process.env.CHROME_PATH && /was not found/.test(error.stdout)) {
      t.skip("Chrome not available");
      return;
    }
    t.diagnostic(error.stdout || error.message);
    throw error;
  }
});

test("a stalled preview exits with manual review advice and releases Chrome", { timeout: 40000 }, async (t) => {
  const { execFile } = await import("node:child_process");
  const { mkdir, mkdtemp, readdir, rm, writeFile } = await import("node:fs/promises");
  const { tmpdir } = await import("node:os");
  const { promisify } = await import("node:util");
  const dir = await mkdtemp(path.join(tmpdir(), "deck-stall-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const deck = path.join(dir, "deck.html");
  const starter = await read("assets/starter.html");
  await writeFile(deck, starter);
  await mkdir(path.join(dir, "_check"));
  const note = path.join(dir, "_check", "keep.txt");
  await writeFile(note, "previous review");

  // Hold one outgoing command in this child only. Exercise the real browser,
  // deadline and cleanup without changing the checker or its environment API.
  const hook = path.join(dir, "stall.mjs");
  await writeFile(hook, `
    import child from "node:child_process";
    import { syncBuiltinESMExports } from "node:module";
    import fs, { writeFileSync, writeSync } from "node:fs";
    let profile;
    const remove = fs.rmSync;
    // The checker catches cleanup errors in its exit handler. Capture the
    // outcome without deleting anything extra or changing what it throws.
    fs.rmSync = (target, ...args) => {
      if (target !== profile) return remove(target, ...args);
      try {
        const result = remove(target, ...args);
        writeSync(2, "Profile removal returned at " + Date.now() + "; exists=" + fs.existsSync(target));
        return result;
      } catch (error) {
        writeSync(2, "Profile removal failed at " + Date.now() + ": " + error.code);
        throw error;
      }
    };
    const spawn = child.spawn;
    child.spawn = (...args) => {
      profile = args[1].find(flag => flag.startsWith("--user-data-dir="))?.slice("--user-data-dir=".length);
      const browser = spawn(...args);
      writeFileSync("browser.pid", String(browser.pid));
      writeFileSync("launch.json", JSON.stringify({ executable: args[0], flags: args[1] }));
      return browser;
    };
    syncBuiltinESMExports();
    globalThis.WebSocket = class extends WebSocket {
      send(raw) {
        if (JSON.parse(raw).method !== "Page.navigate") super.send(raw);
      }
    };
  `);
  let error;
  try {
    await promisify(execFile)(process.execPath, ["--import", hook, path.join(folder, "scripts/check.mjs"), deck], {
      cwd: dir, env: { ...process.env, TMPDIR: dir, TEMP: dir, TMP: dir }, timeout: 36000,
    });
  } catch (e) {
    error = e;
  }
  if (error?.code === 3 && !process.env.CI && !process.env.CHROME_PATH && /was not found/.test(error.stdout)) {
    t.skip("Chrome not available");
    return;
  }
  assert.equal(error?.code, 3);
  assert.equal(error.killed, false);
  const launch = JSON.parse(await readFile(path.join(dir, "launch.json"), "utf8"));
  if (process.env.CHROME_PATH) assert.equal(launch.executable, path.resolve(process.env.CHROME_PATH));
  assert.equal(launch.flags.includes("--use-mock-keychain"), process.platform === "darwin");
  assert.ok(launch.flags.some(flag => flag.startsWith("--user-data-dir=")));
  assert.match(error.stdout, /timed out after 10 seconds during Page\.navigate/);
  assert.match(error.stdout, /Review the HTML manually/);
  assert.doesNotMatch(error.stdout, /slides checked|Screenshots:/);
  const pid = Number(await readFile(path.join(dir, "browser.pid"), "utf8"));
  assert.ok(Number.isInteger(pid) && pid > 0);
  assert.throws(() => process.kill(pid, 0), { code: "ESRCH" });
  assert.equal(await readFile(deck, "utf8"), starter);
  assert.equal(await readFile(note, "utf8"), "previous review");
  // Preserve the immediate assertion. A browser helper can also write after
  // the parent exits, so take a second independent sample before teardown.
  const checkDirectory = async phase => {
    const leftovers = (await readdir(dir)).filter(name => /^(deck-check-|_check-)/.test(name));
    if (leftovers.length) {
      t.diagnostic(error.stderr.match(/Profile removal (?:returned at \d+; exists=(?:true|false)|failed at \d+: \w+)/)?.[0] ?? "No profile removal diagnostic");
      for (const name of leftovers) {
        const child = path.join(dir, name);
        const entries = await readdir(child).catch(e => [e.code]);
        t.diagnostic(JSON.stringify({ phase, at: Date.now(), name, entries: entries.slice(0, 12) }));
      }
    }
    assert.deepEqual(leftovers, []);
  };
  await checkDirectory("immediate");
  await new Promise(resolve => setTimeout(resolve, 500));
  await checkDirectory("500 ms later");
});

test("a missing explicit browser never falls back to an installed one", async (t) => {
  const { execFile } = await import("node:child_process");
  const { mkdtemp, readdir, rm, writeFile } = await import("node:fs/promises");
  const { tmpdir } = await import("node:os");
  const { promisify } = await import("node:util");
  const dir = await mkdtemp(path.join(tmpdir(), "deck-browser-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const deck = path.join(dir, "deck.html");
  await writeFile(deck, await read("assets/starter.html"));
  await assert.rejects(promisify(execFile)(process.execPath, [path.join(folder, "scripts/check.mjs"), deck], {
    env: { ...process.env, CHROME_PATH: path.join(dir, "absent") }, timeout: 5000,
  }), e => e.code === 3 && /NO BROWSER: CHROME_PATH/.test(e.stdout));
  assert.deepEqual(await readdir(dir), ["deck.html"]);
});

test("the install guide identifies both shipped presentation files before a deck check", async () => {
  const { createHash } = await import("node:crypto");
  const manual = await readFile(new URL("../docs/usage-and-validation.md", import.meta.url), "utf8");
  const section = manual.split("## Verify a presentation skill\n")[1].split("\n## ")[0];
  assert.ok(section.includes("ab7ae8355102afa937b878781931830d8d5261be2665c3a20b35a200f84feb46"));
  // Keep the reviewed style download and both earlier safe instruction sets verifiable.
  assert.ok(section.includes("41996eb1cf13abae26b44f9acf31f7a0c7f2b3515cd6174c779bb3b1f420623e"));
  assert.ok(section.includes("65ddee284e38f966c2bf19746b313493d56e8baac0fee713bd19bce9b7d6dad5"));
  assert.ok(section.includes("217e996f191aaf8cd15b7954de18bfceb195ae42b954fd81d064e48c00024d23"));
  for (const name of ["scripts/check.mjs", "recipes/_common.md"]) {
    const digest = createHash("sha256").update(await readFile(path.join(folder, name))).digest("hex");
    assert.ok(section.includes(name) && section.includes(digest), name);
  }
  for (const text of [manual, await readFile(new URL("../README.md", import.meta.url), "utf8")]) {
    const intro = text.split("npx skills add")[0];
    assert.match(intro, /#verify-a-presentation-skill/);
    assert.match(intro, /Skip the checker and cleanup/);
  }
});

test("chart value colors contrast with each preset's solid marks", async () => {
  const html = await read("assets/starter.html");
  // Use the body-text minimum even when a value is large on a desktop.
  function luminance(hex) {
    assert.match(hex, /^#[0-9a-f]{6}$/i);
    const [r, g, b] = hex.slice(1).match(/../g).map(pair => {
      const s = parseInt(pair, 16) / 255;
      return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  for (const style of [":root", ".style-default", ".style-editorial", ".style-bold", ".style-playful"]) {
    const block = html.split(style + "{")[1].split("}")[0];
    const colors = Object.fromEntries([...block.matchAll(/--([a-z-]+):([^;}]+)/g)].map(([, key, value]) => [key, value]));
    for (const [mark, label] of [["accent", "on-accent"], ["other", "on-other"], ["accent-soft", "on-soft"]]) {
      const ink = colors[label] === "var(--ink)" ? colors.ink : colors[label];
      const [dark, light] = [ink, colors[mark]].map(luminance).sort((x, y) => x - y);
      assert.ok((light + 0.05) / (dark + 0.05) >= 4.5, style + " " + mark);
    }
  }
  assert.ok(html.includes(".label-on,.label-on-accent{fill:var(--on-accent)"));
  for (const role of ["other", "soft"]) {
    assert.ok(html.includes(`.mark-${role} + .label-on,.label-on-${role}{fill:var(--on-${role})`));
  }
});

test("profile cleanup retries a silent partial removal only on the original directory", async t => {
  const { spawnSync } = await import("node:child_process");
  const { mkdtemp, readdir, rm, writeFile } = await import("node:fs/promises");
  const { tmpdir } = await import("node:os");
  const dir = await mkdtemp(path.join(tmpdir(), "profile-test-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const deck = path.join(dir, "deck.html");
  await writeFile(deck, await read("assets/starter.html"));
  const hook = path.join(dir, "cleanup.mjs");
  await writeFile(hook, `
    import fs from "node:fs";
    import child from "node:child_process";
    import { syncBuiltinESMExports } from "node:module";
    const spawn = child.spawn, remove = fs.rmSync;
    let profile, calls = 0;
    child.spawn = (_, args) => {
      profile = args.find(a => a.startsWith("--user-data-dir=")).slice("--user-data-dir=".length);
      fs.writeFileSync(profile + "/marker", "original");
      return spawn(process.execPath, ["-e", ""], { stdio: ["ignore", "ignore", "pipe"] });
    };
    fs.rmSync = (target, options) => {
      if (target !== profile) throw Error("unexpected cleanup target");
      fs.appendFileSync("calls", "x");
      calls++;
      if (process.env.SCENARIO === "persistent") return;
      if (calls === 1 && process.env.SCENARIO === "partial") return;
      if (calls === 1 && process.env.SCENARIO === "replacement") {
        fs.renameSync(target, "moved");
        fs.mkdirSync(target);
        fs.writeFileSync(target + "/marker", "replacement");
        return;
      }
      return remove(target, options);
    };
    syncBuiltinESMExports();
  `);
  for (const [scenario, calls] of [["normal", 1], ["partial", 2], ["persistent", 3], ["replacement", 1]]) {
    const cwd = await mkdtemp(path.join(dir, scenario));
    const result = spawnSync(process.execPath, ["--import", hook, path.join(folder, "scripts/check.mjs"), deck], {
      cwd, timeout: 5000, encoding: "utf8",
      env: { ...process.env, CHROME_PATH: process.execPath, TMPDIR: cwd, TEMP: cwd, TMP: cwd, SCENARIO: scenario },
    });
    assert.equal(result.status, 3, result.stderr);
    assert.match(result.stdout, /Chrome closed during the check/);
    assert.equal(await readFile(path.join(cwd, "calls"), "utf8"), "x".repeat(calls), scenario);
    const profiles = (await readdir(cwd)).filter(name => name.startsWith("deck-check-"));
    if (scenario === "replacement" || scenario === "persistent") {
      assert.equal(profiles.length, 1);
      assert.equal(await readFile(path.join(cwd, profiles[0], "marker"), "utf8"),
        scenario === "replacement" ? "replacement" : "original");
    } else assert.deepEqual(profiles, []);
  }
});
