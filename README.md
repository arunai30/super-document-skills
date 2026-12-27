# Super Document Skills

Make HTML slides, reports and diagrams in your own style with Claude Code or Codex. These six open-source skills help cut AI slop like invented explanations, crowded slides and the same layout on every page.

> CEO wants the growth update in 5 slides. punchy, no fluff.

[See all five slides and the full request](https://shareartifacts.dev/presentations/gallery/growth-update)

That’s how we asked Claude Code for a deck. In this fictional update, paid subscriptions grew 11% against a 6% target. A creator mentioned the company that month. Did the mention drive growth? The notes don’t say. Slide two treats the mention and an expiring discount as possible causes. Slide three shows churn rising from 2.6% to 3.1%.

Bring a brand guide, describe a look or let the agent choose. Edit the HTML locally without a Share Artifacts account. If you want to send one link and update it later, [share the reviewed file](#share-a-link).

[Choose a skill](#start-with-the-job-you-need-done) · [Install](#install) · [Check the deck study](#presentation-test-results)

## Start with the job you need done

- **[Presentation skill](skills/create-html-presentation/SKILL.md)** · Build a deck for a product update, decision, roadmap, talk or lesson. [See the five-slide growth update](https://shareartifacts.dev/presentations/gallery/growth-update).
- **[Visual report](skills/create-visual-report/SKILL.md)** · Turn a CSV export from a spreadsheet into an HTML report. [Compare signups with conversion](https://shareartifacts.dev/guides/spreadsheet-to-html-report).
- **[Project management](skills/create-project-management-artifact/SKILL.md)** · Explain why the team needs two more days of testing even as more tasks get done. [Read the weekly status report](https://shareartifacts.dev/guides/weekly-status-report).
- **[Client decision brief](skills/create-client-decision-brief/SKILL.md)** · Show what each quote leaves out and who would need to own routing. [Compare two estimates](https://shareartifacts.dev/guides/client-decision-brief).
- **[Visual explainer](skills/create-visual-explainer/SKILL.md)** · Explain why a saved copy still shows the old notice after the original changes. [Follow a cached notice](https://shareartifacts.dev/guides/technical-concept-explainer).
- **[Workflow diagram](skills/create-workflow-diagram/SKILL.md)** · Mark where the system accepts an order and what happens afterward. [Trace a checkout order](https://shareartifacts.dev/diagrams#static-checkout).

## Examples

The examples above are fictional. The four guides for reports, project updates, client briefs and explainers include the website’s shared visual report instructions. For the individual skill files, use the skill names above.

Adjust a sound check in a [wedding vendor timeline](examples/handouts/README.md#wedding-vendor-timeline) or adapt a [workshop handout](examples/handouts/README.md#workshop-participant-handout) for your next group. Both HTML examples work offline.

[Try a one-slide correction](examples/README.md#check-a-one-slide-edit) in the [onboarding pilot deck](examples/README.md#build-a-story-for-a-decision). Can you spot the stale caption before you ask your agent? No install needed. You can also explore the [checkout workflow diagram](examples/README.md#show-how-a-system-works).

<details>
<summary>Try a two-row CSV report. Did the signup rate improve?</summary>

Give your agent just this first request.

```text
Use create-visual-report if available. Make a local HTML
report from this fictional CSV. Show the counts, a chart
of signup rates and the change in percentage points.
Use completed signups divided by eligible visits.
Don't infer a cause. Do not publish.

period,eligible_visits,completed_signups
A,1000,100
B,2000,160
```

Now try a correction in the same conversation.

```text
Only B's eligible visit count changed. It should be 1,600.
Save a new local copy with the corrected data. Update
the headline, chart and explanation. Keep the original
file and do not publish.
```

<details>
<summary>Check both versions by hand</summary>

- **Original.** Signups rose 60% from 100 to 160. The rate fell by 2 percentage points, from 100 ÷ 1,000 = 10% to 160 ÷ 2,000 = 8%.
- **Corrected.** B now has 160 ÷ 1,600 = 10%. The rates are equal. The 60% signup increase still holds. Check the headline, chart and caption for any lingering claim that the rate fell.

</details>
</details>

[![Six styles for the same pricing decision, including forest green with serif titles, a dark keynote, and a coral and sunflower design.](examples/previews/decision-deck-styles.png)](docs/decision-deck-results.md)

You can ask your agent for a different look each time. Explore [more deck styles](https://shareartifacts.dev/presentations/gallery) or see [how a saved style carries across formats](https://shareartifacts.dev/styles#styles-in-action).

## Install

**Already have the presentation skill?** Older copies can delete the `_check` folder beside your deck and run scripts in the deck. Skip the checker and cleanup until you [verify both files](docs/usage-and-validation.md#verify-a-presentation-skill). Review slides manually in the meantime. Back up local edits before replacing a skill.

Keep decks and notes outside the skill folder. Before adding another agent or reinstalling, back up local edits and extra files outside the project. If Claude Code and Codex [share a skill folder](docs/usage-and-validation.md#install), installing for Codex alone can replace files Claude Code uses.

Want all six skills together? Choose the [Claude Code plugin for this project](docs/claude-code.md) or the [Codex CLI plugin across projects](docs/codex.md). Use one setup to avoid duplicate skills. [Update an existing Codex plugin](docs/codex.md#update-the-codex-plugin).

For the presentation skill alone, run one command from your project and choose project scope if prompted.

For Claude Code

```sh
npx skills add arunai30/super-document-skills --agent claude-code --skill create-html-presentation --copy
```

For Codex

```sh
npx skills add arunai30/super-document-skills --agent codex --skill create-html-presentation --copy
```

From the project root, look for `.agents/skills/create-html-presentation/SKILL.md`
and [verify the copy Codex will use](docs/usage-and-validation.md#verify-a-presentation-skill)
before running the slide checker.

To install another skill, replace `create-html-presentation` with its folder name. You can also pass `'*'` to install all six. Check that the skill appears in your agent.

If your agent supports [Agent Skills](https://agentskills.io/specification), you can also [import the complete skill folder](docs/usage-and-validation.md#install), including its assets, references, and license.

## Try a skill

Before making a deck, [verify the copy your agent will use](docs/usage-and-validation.md#verify-a-presentation-skill). If you cannot verify it, tell your agent to skip the checker and cleanup and leave existing files alone.

Try the [growth update](https://shareartifacts.dev/presentations/gallery/growth-update) with your agent. Open **Read the whole request** and copy the fictional notes. Add a style request and keep the file local for review.

> Use create-html-presentation. Make the slides feel like a print magazine. Try cream paper, dark green type and a coral accent. Save a new local HTML file and leave existing files alone. Skip the checker and cleanup.

Open the deck. Did the agent stick to five slides, show the rise in churn and leave the cause of growth open?

Give your agent your notes, name the audience and describe the result you want. Here’s one way to request a report.

> Use create-visual-report to turn the attached pilot notes into a decision brief
> for our operations lead. Help them decide whether to extend the pilot. Compare
> the options, show the evidence and unknowns, and use a warm editorial style.
> Create a local HTML file. Keep it local for review.

Open the file in a browser and check the facts and layout. If you want to start with sample notes, [try the seat reservation explainer](examples/try-it.md).

## Presentation test results

A blind model reviewer flagged statements beyond the supplied notes in **60 of 90 distinct decks without our skill** and **5 of 96 with it**. All five flags with the skill were on product decisions. An error already in the notes could pass this check. Verify important claims against the source.

In October 2026, Claude Code with Claude Opus 5.5 and Codex with GPT-6.1 Sol tackled 24 briefs, six in each category. We held three per category out of tuning. Six decision decks appeared in two comparisons each. Counting each deck once gives 186 distinct decks in 96 pairs. Codex also used built-in presentation guidance on some tasks in both groups.

| Deck type | Without our skill | With our skill |
| --- | ---: | ---: |
| [Product decisions](docs/decision-deck-results.md) | 11 of 18 | 5 of 24 |
| [Talks and lessons](docs/talk-deck-results.md) | 16 of 24 | 0 of 24 |
| [Roadmaps](docs/roadmap-results.md) | 17 of 24 | 0 of 24 |
| [Product updates](docs/product-update-results.md) | 16 of 24 | 0 of 24 |

The reviewer called the deck plain or sparse in 15 of 96 reviews with the skill and 5 of 96 without it. These are historical model judgments. We did not measure what people preferred.

[Check the counts and inspect the review data](docs/decision-deck-results.md#how-to-check-the-counts).

A [separate test on two decision memos](docs/doc-to-deck-results.md) compared versions of the skill. The model reviewer flagged unsupported statements in 8 of 8 decks before the change and 0 of 8 after it.

## Share a link

You can use the skills on your computer without a share/artifacts account. If you want a link, [prepare a copy for readers](https://shareartifacts.dev/share-html) and connect a compatible agent. Review the file and the title your agent will save before approving publication. A public preview can show that title.

New pages default to owner-only access. For [named readers](https://shareartifacts.dev/guides/share-html-privately), select Specific people alone. A password or email domain gives readers another way in. You can also make a page public or set an expiry date.

**Updating a report next week?** Keep the complete HTML file, page ID, link and version together in a private folder. In a new chat, [update the same report](docs/usage-and-validation.md#update-the-same-report) so readers can keep their link.

If you save your fonts, colors, and layout preferences in share/artifacts, connected agents with access can reuse them. Readers can open a deck on their phones or present it full screen. Where PDF export is enabled, they can download a copy.

The first five successful publishing actions are free. Each publish, update, or republish counts as one.

[Connect your agent](https://shareartifacts.dev/connect) · [How sharing works](docs/usage-and-validation.md#optional-publishing-with-shareartifacts) · [Publishing plans](https://shareartifacts.dev/pricing)

## Documentation and contributing

The [usage guide](docs/usage-and-validation.md) covers installation, supported formats, and validation. You can also read about [workflow diagrams](docs/diagram-vision.md) or follow the [client decision brief walkthrough](examples/client-decision-brief/README.md).

If something is unclear or you want to suggest another document type, [open an issue](https://github.com/arunai30/super-document-skills/issues).

When reporting a result, include the skill, agent, intended reader, and what was unclear. Use redacted or made-up source notes when sharing an example. Maintainers can run `node --test tests/*.test.mjs` with Node.js 24 or newer.

## License

[MIT](LICENSE). Each skill includes a copy of the license.
