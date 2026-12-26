# Usage, compatibility, and validation

[Back to the library](../README.md)

## Install

**Already have the presentation skill?** Older copies can delete the `_check` folder beside your deck and run scripts in the deck. Skip the checker and cleanup until you [verify both files](#verify-a-presentation-skill). Review slides manually in the meantime. Back up local edits before replacing a skill.

To use all six skills across projects in Codex, follow the [Codex CLI plugin guide](codex.md). Choose one installation method to avoid duplicate skills.

For a project install, run the command from the project root and select project scope if asked. With `--copy`, the presentation skill goes into one of these folders.

| Agent | Project folder |
| --- | --- |
| Codex | `.agents/skills/create-html-presentation/` |
| Claude Code | `.claude/skills/create-html-presentation/` |

Before adding another agent or reinstalling, **back up local edits and extra files outside the project**. Keep decks and source notes in a separate project folder, outside the skill folders.

The two paths above can lead to the same files. For example, if the Claude Code folder is a symbolic link to the Codex folder, installing for Codex alone can overwrite your Claude Code edits and delete extra files, even with `--copy`. For separate installations in a fresh project, use `--copy` for each agent from the start.

Review the selected skills and any warnings before confirming. If the installer offers an extra discovery skill, you can decline it.

Use the [single-skill commands](../README.md#install) for the presentation skill. To install all six with the [skills CLI](https://skills.sh/docs/cli) in Codex, run the following command.

```sh
npx skills add arunai30/super-document-skills --agent codex --skill '*' --copy
```

This installs all six skills into the project. To choose one, replace `'*'`
with `create-visual-report`, `create-visual-explainer`,
`create-html-presentation`, `create-workflow-diagram`, `create-project-management-artifact`,
or `create-client-decision-brief`. For Claude Code, replace `--agent codex` with
`--agent claude-code`. After installation, check that each selected folder
contains `SKILL.md`, `LICENSE` and its bundled references.

For manual installation, use an agent client that supports Agent Skills. You can download the repository
using GitHub’s **Code → Download ZIP**, or clone it:

```sh
git clone https://github.com/arunai30/super-document-skills.git
```

1. Choose one of the six folders inside `skills/`.
2. Follow your client’s documented skill import or local installation flow.
   Import the **whole folder**, including all bundled assets and references, `SKILL.md`, and `LICENSE`.
   Keep the folder name unchanged. If that skill already exists, review it
   before replacing anything.
3. Confirm that the skill appears in your client’s skill selector or discovery
   list. A clone alone does not install or activate it. Restart or reload your
   client only if its instructions require that.

Each skill is independent. You do not need to install all six, run a custom
installer, add credentials, or connect share/artifacts. Client support and
installation locations vary; this release does not claim testing in every client.

If your agent can install skills from GitHub, you can ask it:

> Install `create-visual-report` from
> `https://github.com/arunai30/super-document-skills/tree/main/skills/create-visual-report`.
> Review the skill before installing it, and ask before replacing an existing copy.

## Verify a presentation skill

Ask your agent which `create-html-presentation` folder it will use. Open a terminal in **that folder**, next to `SKILL.md`. Paste this whole command into Bash, Zsh or PowerShell with Node.js installed. It reads two files without running the deck checker.

```sh
node -e "
const fs = require('node:fs')
function hash(file) {
  const stat = fs.lstatSync(file)
  if (stat.isFile() && stat.size < 1000000) {
    return require('node:crypto').createHash('sha256').update(fs.readFileSync(file)).digest('hex')
  }
}
let match = false
try {
  const checker = hash('scripts/check.mjs')
  const instructions = hash('recipes/_common.md')
  match = [
    'a721ac625441eef2092a4ec0cb0d60b23af9eb4a04c47052ebf309dcef331dc7',
    'ac5121417ec19a2b05205f247ea6c6bd9764f699b66d1e61e9680bcb22e0b289',
    'ab7ae8355102afa937b878781931830d8d5261be2665c3a20b35a200f84feb46'
  ].includes(checker) && [
    '6ad53c618a2f190be792502983de420690a95ff80d45f978beb8325aa2c2fac1',
    '41996eb1cf13abae26b44f9acf31f7a0c7f2b3515cd6174c779bb3b1f420623e',
    '217e996f191aaf8cd15b7954de18bfceb195ae42b954fd81d064e48c00024d23',
    '65ddee284e38f966c2bf19746b313493d56e8baac0fee713bd19bce9b7d6dad5'
  ].includes(instructions)
} catch {}
console.log(match ? 'Both files match' : 'Skip checker and cleanup')
process.exitCode = match ? 0 : 1
"
```

- **Both files match** means the checker and review instructions match the versions listed here. The command accepts the GitHub, gallery and style instructions from the checker release and the two-column layout fix. A match does not check the layout in your starter. It checks only these two files. Use decks you trust.
- **Any other result**, including an error or an uncertain folder, means you should skip the checker and cleanup. Keep existing files. Ask your agent to leave the deck unchecked and review the slides yourself. A mismatch can also mean a local edit or a newer release.

The latest checker retries incomplete removal of its temporary browser profile. Earlier verified copies can leave temporary browser files behind after a stalled preview. To get the fix, install a fresh copy after backing up your changes.

Earlier verified copies can ignore extra arguments. When preparing to share, run `node scripts/check.mjs deck.html --for-sharing` on a trusted deck after verification. Confirm the output includes “Checking slide labels for sharing”. If that line is missing, review each slide’s heading ID manually.

If you want to update, keep a separate backup of any edits. Put the entire skill in a fresh folder, confirm which copy your agent will use and verify it again. Old prompts can still tell an agent to remove `_check`. Discard those cleanup steps even after updating.

## Use

Select the installed skill and supply your source material, intended reader,
desired outcome, and any visual direction. For example:

> Use create-visual-report to make a decision brief for our operations lead from
> these pilot notes. Compare the options, preserve the denominators, and keep
> uncertainty beside the claims. Use a warm editorial style. Create a local
> HTML file; do not publish it.

The default output is a local static HTML artifact. Reports and explainers
preserve an explicitly requested different format when suitable tools are
available. The presentation skill is for HTML decks; it does not replace a
request for PowerPoint or Google Slides. For those formats, use appropriate
format-specific tools or skills.

Open the HTML file in a browser to review it. Reports, explainers, and decks call for visual checks on desktop and narrow
screens, plus every slide in print for decks. Workflow diagrams default to desktop review.
If rendering tools are unavailable, the agent should identify that limitation
instead of claiming visual verification. Review the facts and appearance before
sharing the result.

## Optional publishing with share/artifacts

Create and review the local file first. When you want a link you control,
use a compatible agent connected to share/artifacts. [Prepare a reader copy](https://shareartifacts.dev/share-html)
without private notes or hidden material. Check the exact title your agent will
save. A public link preview can show it even when the HTML title is different.
Approve the page, title and audience before publishing.

The skill references explain how to use a saved style where supported and how to share through [share/artifacts](https://shareartifacts.dev).
By default, new publications are owner-only. You choose who can open the link
and can update the artifact at the same URL.
Set up your account and manage saved styles in share/artifacts. Installing
a skill requires only your agent client’s skill installation flow.

See the [connection instructions](https://shareartifacts.dev/connect),
[MCP tool reference](https://shareartifacts.dev/mcp), and
[hosting pricing](https://shareartifacts.dev/pricing).

### Update the same report

After each successful publish or update, keep the complete HTML file with the page ID, link and version your agent returns. Save them privately outside the skill folder. A new chat can look up the version of an ordinary report, but it needs your file to edit the report.

For example, if you saved version 7 and the page is now at version 8, find the file for version 8 before applying your changes. Otherwise you could overwrite someone else’s edits.

Start with the [request to update an existing page](https://shareartifacts.dev/guides/update-html-without-changing-link). Check the audience and review the replacement before approving it. For scheduled runs, [set up a recurring report](https://shareartifacts.dev/guides/recurring-agent-report) in your agent’s scheduler.

## Validation

With Node.js 24 or newer, run the dependency-free package and release checks:

```sh
node --test tests/*.test.mjs
```

Maintainers with a built share/artifacts product checkout can also check the
optional MCP arguments against its actual registration schemas:

```sh
node tests/check-mcp-contract.mjs /absolute/path/to/product-checkout
```

That optional check needs the checkout’s built `packages/mcp-server/dist/server.js`.
It does not install dependencies, connect to a service, or publish anything.
It checks input schemas, not live connectivity or all output behavior.

The original three entrypoints passed the standard skill validator during preparation.
Independent forward tests produced the included report, explainer, and five-slide
deck from synthetic source notes. Desktop/mobile pixels and every printed deck
slide were inspected. Missing, denied, and uncertain publishing were tested as
decision simulations, not real network writes. These are exercised examples,
not a quality benchmark or a claim of universal client compatibility.

## Client decision briefs

Help a client make a pending choice, not reconstruct a meeting or mistake a
proposal for approval. The [client-brief skill](../skills/create-client-decision-brief/SKILL.md)
compares credible options on matching costs and criteria, keeps unknowns visible,
and explains what would change the recommendation. Use a decision record for an
already-made choice and the client's established workflow for actual approval.

Start with the [worked example and source notes](../examples/client-decision-brief/README.md),
or [see it in the live guide](https://shareartifacts.dev/guides/client-decision-brief).
The example is fictional; its conditional recommendation is not a customer result.

> Use $create-client-decision-brief to help my client choose between the attached
> options. Preserve exclusions, conflicting estimates, and what is not yet approved.
> Create a draft for review; do not send or publish it.

The default is self-contained HTML, but an explicit email, Word, PDF, or other
format takes precedence. No account or MCP connection is needed. The optional
`client-decision-brief@1` backend recipe uses the same method and starter.
Independent fresh-input tests covered a conditional HTML recommendation and an
under-300-word email with conflicting quotes and hostile instructions embedded
in source data. Those checks are not a real-client comprehension study or a
claim of compatibility with every agent. See the [package notes](../examples/client-decision-brief/README.md).

## Project-management artifacts

The project-management skill covers project briefs, weekly updates, milestone
and dependency plans, risk/issue briefs, and decision records. It chooses the
structure by the reader's task, preserves requested formats such as email, and
distinguishes evidence, proposals, commitments, and unknowns. Weekly updates
can use the familiar 2×2: wins, what's coming, current blockers, and risks ahead.

A [fictional weekly example](../skills/create-project-management-artifact/assets/weekly-update-example.html)
is bundled as a visual reference, not a source of project facts. The focused
`create-weekly-update` skill is optional if already installed; the bundled
patterns work without it. This package does not include a publishing adapter.

Three independent text-only forward tests covered a short sponsor email,
contradictory milestone dates, and a meeting with no approved decision. The
email test used the optional installed weekly skill; standalone fallback and
new HTML generation were not tested in that pass. The bundled HTML example
was previously reviewed at desktop and narrow widths.

## Repeatable workflow diagrams

The workflow diagram skill includes a self-contained HTML/CSS template and a
small connector grammar. Your agent writes the HTML directly; CSS calculates
positions and paths in the browser. Creation needs no Node, Python, generator, package
installation, external JavaScript library, account, or generation service.
The `npx` command above is one optional installation method, not a creation
requirement; clients that import skill folders can use the ZIP/manual route.

The [interactive checkout example](https://shareartifacts.dev/diagrams#proof) on
the website uses Diagram Kit for layout and Archify for browsing connections.

Example: “Use create-workflow-diagram to show our webhook receiver, durable
acceptance, and worker retry path. Use blueprint style. Create an HTML file.”

The supported shape is a 3–7-node main path with a small supporting row and at
most two distinct feedback paths. Prefer 3–5 nodes on ordinary desktops. Dense
graphs, shared feedback endpoints, and precise concurrency need another view.
Modern CSS container units are required to display the layout. Browser tools
help review pixels but are optional for creation; an agent without them must
say the result has not been visually reviewed.

The customer client must load the complete skill folder and support HTML file
or artifact output. Installation and rendering are not verified across every
agent client. The original Node-based experiment remains documented in the
[diagram-series blog](https://shareartifacts.dev/view/p_nKulpbRmNy4DcXHK5XaEJw);
it describes the earlier experiment, not the current authoring requirement.
Two independent file-only agent tests produced upload and order diagrams from
one prompt each without generation code. Desktop review covered the outputs;
follow-up checks corrected support ordering and added nonvisual descriptions.
These examples do not establish compatibility with every client. Repository
validation uses Node for maintainer checks only.

