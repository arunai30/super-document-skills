# Super Document Skills for Claude Code

Turn your notes into an HTML deck, then use the same plugin for a report,
project update, client brief, explainer or diagram. You can draft locally
without a Share Artifacts account.

[See the five-slide growth update and its source notes](https://shareartifacts.dev/presentations/gallery/growth-update).
The notes say subscriptions rose 11%. Can you tell what caused the increase?

## Choose one setup

**Only need slides?** Use the [standalone presentation skill](../README.md#install).
If you already have standalone skills in this project, avoid duplicate copies.
Try the plugin in a separate project first.

**Want all six skills?** Inspect the [skills](../skills),
[plugin](../.claude-plugin/plugin.json) and [catalog](../.claude-plugin/marketplace.json).
This repository provides the catalog directly. The command adds it to your
Claude Code **user settings** and enables the plugin for you in **this project**.
It includes no hooks or MCP server.

Run this from your project folder in a terminal. We tested Claude Code 2.1.346.

```sh
claude plugin install super-document-skills --marketplace arunai30/super-document-skills --scope local
```

Run `claude plugin list` to check that the plugin is enabled. If your
CLI lacks `--marketplace`, use the standalone instructions instead.

## Try a deck

Before making slides, [verify the checker files in the copy your agent will use](usage-and-validation.md#verify-a-presentation-skill).
Older copies can delete a nearby `_check` folder and run slide scripts.
If you can’t verify your copy, skip the checker and cleanup. The practice
request below skips both.

Open the [growth update](https://shareartifacts.dev/presentations/gallery/growth-update)
and expand **Read the whole request**. Start a new Claude Code session
in the project. Paste this request and add the fictional notes before sending.

```text
/super-document-skills:create-html-presentation Make five slides for
our growth review using the notes below. Use warm colors and large type.
Separate results from possible explanations. Save the HTML locally.
Use a new file. Leave existing files alone. Skip the checker and cleanup.
Do not publish or send it.
```

Open the HTML in your browser. Check the reported increase against the
6% target. The notes mention both a creator and a discount. They leave
the cause of the increase open.

Read each slide at presentation size. Check that chart labels fit and the
numbers match the notes. The optional checker needs Node.js 22 or later
and Chrome or Chromium. Keep decks and notes outside the plugin cache.
[Sharing a reviewed file](usage-and-validation.md#optional-publishing-with-shareartifacts)
is a separate step.

## Update or remove

To update the catalog and this project’s plugin, run both commands and
restart Claude Code. The plugin follows Git revisions, so its version
looks like a short commit ID.

```sh
claude plugin marketplace update share-artifacts
claude plugin update super-document-skills@share-artifacts --scope local
```

To uninstall the plugin from this project, run this instead.

```sh
claude plugin uninstall super-document-skills@share-artifacts --scope local
```

The catalog stays in your user settings. If you no longer use it in
**any** project, you can also remove the catalog and its plugins.

```sh
claude plugin marketplace remove share-artifacts
```
