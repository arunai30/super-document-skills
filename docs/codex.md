# Make HTML slides and reports with Codex CLI

Install Super Document Skills once to use the six skills across your Codex
projects. Try a five-slide update below and check whether the deck invents
a reason for growth. You can save the HTML locally without a Share Artifacts
account.

**Working in just one project?** Use the [project install](usage-and-validation.md#install)
for one or all six skills. If you already have a standalone copy, keep using
it or resolve duplicates before installing the plugin. Back up any edits
outside the skill folders.

## Install all six across projects

Review the [six skills](../skills), [plugin](../.claude-plugin/plugin.json)
and [catalog](../.claude-plugin/marketplace.json). The catalog comes directly
from this GitHub repository. The plugin contains no hooks or MCP server.

Run these commands in a terminal. The first adds the catalog to your Codex
settings. The second enables the plugin for your user across projects that
use those settings. The last checks the installation.

```sh
codex plugin marketplace add arunai30/super-document-skills
codex plugin add super-document-skills@share-artifacts
codex plugin list --marketplace share-artifacts
```

Look for `super-document-skills` in the list. We tested Codex CLI 0.180.0.
If your CLI lacks these commands, use the [project install](usage-and-validation.md#install).

## Try a five-slide growth update

Start a new Codex session in a working folder. Copy this request with its
fictional source notes.

```text
Use super-document-skills:create-html-presentation to make five HTML
slides for the CEO’s October growth review. Use warm colors and large
type. Separate results from possible causes. Use only the notes below.
Save a new local file. Do not overwrite, publish or send anything.

Paid subscriptions reached 8,940, up 11% month over month against a
6% growth target. We don’t know why yet. A creator mentioned us on
October 9. An annual discount ended mid-month and might have brought
sign-ups forward. Analytics is checking the sources this week.
Trial-to-paid conversion has held at 14% for three months.
Monthly churn rose from 2.6% in September to 3.1% in October.
Referral credits cost $2,400 for 120 referred sign-ups.
Ask for approval to continue credits through November for about
$2,000–$3,000 to get a clearer read.
```

Open the HTML in your browser. Can you find the 11% result and 6% target,
the rise in churn and the November request? Did the deck give the creator
credit for growth? The notes leave the cause open.

[Compare with the five-slide example and its original, longer brief](https://shareartifacts.dev/presentations/gallery/growth-update).
For a second format, try the [weekly report from six notes](../examples/weekly-project-update.md#request-and-source-notes).
Skip its installation step.

## Share a finished deck (optional)

Keep the original file. Make a copy for readers and remove private notes,
hidden material and logs before sharing it with anyone, including your
agent. You can stop here and use the file locally.

- **First time sharing?** [Prepare a reader copy](https://shareartifacts.dev/share-html).
  Choose a presentation if you want to edit slides in a later chat.
  Review the preview, saved title and audience before approving publication.
- **Already shared through Share Artifacts?** [Update the same link](https://shareartifacts.dev/guides/update-html-without-changing-link#update-request).
  Compare the correction with the current version before approving the update.

Publishing through Codex requires a separate connection. The first five
successful publishing actions are free. Each publish, update or republish
counts as one. [See publishing plans](https://shareartifacts.dev/pricing).

## Update the Codex plugin

If you installed the plugin above, **back up any local edits outside the
plugin cache first**. In Codex CLI 0.180.0, an update replaced edited files
and removed extra files there even when the release stayed the same.
Standalone project copies use a [separate install](usage-and-validation.md#install).

Run this once for all projects using the same Codex settings.

```sh
codex plugin marketplace upgrade share-artifacts
```

Start a new session and ask Codex to check the installed copy.

> Open the installed super-document-skills:create-html-presentation skill
> and read its local `references/share-artifacts.md`. Which format does it
> request for a saved deck style? Which title should I check before sharing?
> Show the file path. Keep this read-only and offline.

Look for `{"format":"presentation"}` and a check of the saved page title,
which can differ from the HTML `<title>`. If the answer differs, use the
path to check whether Codex read a separate project copy.

## Remove the plugin

These commands affect all projects using the same Codex settings. Remove
the catalog only if you no longer need it. Keep your work outside the
plugin cache.

```sh
codex plugin remove super-document-skills@share-artifacts
codex plugin marketplace remove share-artifacts
```

[Back to the library](../README.md)
