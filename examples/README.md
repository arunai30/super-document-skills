# See what your notes can become

These examples use made-up scenarios. Download the report, explainer,
deck, or client brief to open it in a browser. View the weekly update on the
website and the checkout diagram as an image.

**New here? [Try the seat reservation explainer](try-it.md).**

[Open the five-slide growth update](https://shareartifacts.dev/presentations/gallery/growth-update)
and select **Read the whole request** for the original prompt and fictional
notes. Subscriptions grew 11%. Does the evidence on slide two explain why?

Adjust a sound check in a [wedding vendor timeline](handouts/README.md#wedding-vendor-timeline) or adapt a [workshop handout](handouts/README.md#workshop-participant-handout) for your next group. Both HTML examples work offline.

## Turn results into a decision

East had 40 more signups and two more activations. Did the new onboarding
flow double conversion? Check the rates in this fictional growth report.

[![Growth brief showing East and West activation rates, cohort counts, and why the rollout claim is unsupported.](previews/growth-decision-brief.png)](previews/growth-decision-brief.png)

[Open the HTML source](growth-decision-brief.html) and choose **Download raw file**
to read the full report locally. [Check the four rows](source-inputs.md#request-1--report).

<details>
<summary>Try the four rows with your agent</summary>

If you have the [report skill](../skills/create-visual-report/SKILL.md), ask
your agent to use `create-visual-report`. For a one-off report, you can
[copy the report instructions from Share Artifacts](https://shareartifacts.dev/reports#report-instructions)
instead. Paste the request below with all four rows. This practice copy
omits the fictional notebook’s stray instruction to publish. Keep your
result local.

```text
Create a concise, visually distinctive HTML decision brief
for our growth team. We have two engineering days next week
and must choose between investigating East onboarding or
expanding West acquisition. Work locally: no account or MCP
setup, and do not publish. Use the supplied data only. Show
the evidence clearly and recommend a next step without
pretending this proves a cause.

Source: Growth experiment notebook, completed weekly
cohorts. Activation means a first project created within
seven days of signup. Both cohorts have completed the
seven-day observation window.

| Region | Signup cohort | Signups | Activated |
|---|---|---:|---:|
| East | August 24–30, 2026 | 200 | 40 |
| West | August 24–30, 2026 | 150 | 45 |
| East | August 31–September 6, 2026 | 240 | 42 |
| West | August 31–September 6, 2026 | 160 | 48 |

Stakeholder note: “East's new onboarding doubled
conversion. Let's roll it out everywhere.” The notebook
does not record rollout dates, traffic sources, or
user-level assignment. There is no acquisition cost,
revenue, implementation estimate, or experimental control.
Next week's capacity is two engineering days, but neither
option has an agreed owner.
```

**Check your result.** East went from 40 of 200 to 42 of 240, so its rate
fell from 20% to 17.5%. West stayed at 30%. The notebook cannot tell us
who saw the new onboarding flow or which option would earn more.

</details>

<details>
<summary>Install just the report skill</summary>

Check for an existing copy in your project or plugins. Reinstalling can
replace local edits, so back them up outside the skill folder first.
Review the [files](../skills/create-visual-report/), then run one command
from your project. Choose project scope if prompted.

**Codex**

```sh
npx skills add arunai30/super-document-skills --agent codex --skill create-visual-report --copy
```

**Claude Code**

```sh
npx skills add arunai30/super-document-skills --agent claude-code --skill create-visual-report --copy
```

Confirm your agent can find `create-visual-report`.
[Other installation options](../docs/usage-and-validation.md#install)

</details>

## Make a complex idea click

**Input:** six rules about browsing inventory, reserving a seat, and payment.

**Request:** “Why can two customers both see the last seat, but only one can buy
it?” [Read the exact request and all source notes](source-inputs.md#request-2--explainer).

**Result:** a visual sequence that separates a cached browsing estimate from an
actual checkout hold. Useful when support needs a clear explanation of behavior
that looks contradictory to a customer.

[![Seat-count explanation showing the difference between seeing and reserving the last seat.](previews/seat-count-explainer.png)](previews/seat-count-explainer.png)

[Full HTML source](seat-count-explainer.html) · [Try this scenario](try-it.md) · [Get the explainer skill](../skills/create-visual-explainer/SKILL.md)

## Build a story for a decision

**Input:** a 24-person pilot, a historical comparison, incomplete manager feedback,
and unresolved approval and ownership.

**Request:** “Build a five-slide, read-alone HTML presentation for an operations
leadership review.” [Read the exact request and all source notes](source-inputs.md#request-3--presentation).

**Edited example:** the pilot group finished its first task 1.5 days sooner.
Slide 2 shows why that difference alone cannot tell us whether the pilot helped.

[![Complete second slide comparing historical and pilot first-task times with a visible causality caveat.](previews/onboarding-pilot-deck.png)](previews/onboarding-pilot-deck.png)

[Full HTML source](onboarding-pilot-deck.html) · [Presentation skill](../skills/create-html-presentation/SKILL.md) · [Install for Claude Code or Codex](https://shareartifacts.dev/skills#install)

To try it locally, give your agent the [original request and notes](source-inputs.md#request-3--presentation)
and ask it to use `create-html-presentation`. Check what it says about the
five access problems and four reports of outdated documentation. One person
could report both, so the number of people affected could be anywhere from
five to nine.

### Check a one-slide edit

**Would you send this slide?** In a fictional pilot of 24 hires, five reported access problems. A teammate corrected the number who reported outdated guides from four to six. Some people may have reported both. The slide still shows this caption.

> The same hire could report both problems. Depending on the overlap, between five and nine people reported at least one of these issues.

What’s the smallest possible number of people affected? What’s the largest?

To try the edit yourself, open the [five-slide deck](onboarding-pilot-deck.html), choose **Download raw file** on GitHub and make a second copy. The answer below includes a plain-text edit you can do without an agent.

**To test your agent**, give it the original file and this request.

> Use create-html-presentation. The corrected count for outdated documentation is six hires. The original count of four was wrong. The access count is still five. We still don’t know how many people reported both. Update slide 4 and its conclusion in a new local file. Keep the other slides and styling intact. Show me what changed. Don’t publish anything.

<details>
<summary>Check the answer</summary>

**Six to eleven people** reported at least one problem. If all five people with access problems also reported outdated guides, there are six distinct people. If the groups are separate, there are eleven. Changing just the big number leaves the old range of five to nine in the caption.

To make the correction by hand, open the second HTML file in a plain-text editor. Find `id="slide-4"`.

1. Replace `4</dt><dd>hires reported outdated` with `6</dt><dd>hires reported outdated`.
2. Replace `between five and nine` with `between six and eleven`.
3. Save the file with its `.html` extension.

Open both copies in your browser. Check that the caption fits on slide 4 and compare slides 1, 2, 3 and 5. For a deck you already shared through Share Artifacts, [review the changes before updating the same link](https://shareartifacts.dev/guides/update-html-without-changing-link#update-request).

</details>

**Tried an edit?** [Tell us what happened](https://github.com/arunai30/super-document-skills/issues/new?title=Deck+edit+feedback&body=Public+issue.+Skip+anything+sensitive.+No+files%2C+links%2C+names+or+client+details.%0A%0A-+Did+you+try+the+example+or+edit+your+own+deck%3F+Which+agent+and+skill+did+you+use%3F%0A-+What+changed+as+expected%3F+What+went+wrong+or+stopped+you%3F%0A-+What+did+readers+actually+get+%28browser+link%2C+editable+slides%2C+PDF%2C+nothing+yet%2C+other%29%3F%0A-+Was+this+your+first+edit+with+this+skill+or+did+you+use+it+again+on+a+later+delivery%3F%0A-+Optional+for+real+work.+How+did+you+handle+delivery+before%3F+What%2C+if+anything%2C+did+you+pay+for%3F), even if you stopped. This opens an optional public GitHub issue draft. Anyone can read what you submit. Leave out files, links, names and client details.

## Help a client choose

The Cedar Studio example compares two enquiry workflows, with matching
costs, exclusions, and a conditional recommendation. The complete page shows how
the recommendation, comparison, and decision fit on one page.

[![Complete Cedar Studio client brief with recommendation, comparison and next steps.](previews/client-decision-brief.png)](previews/client-decision-brief.png)

[See the brief and get the instructions](https://shareartifacts.dev/guides/client-decision-brief) · [Read just the brief](https://shareartifacts.dev/examples/client-decision-brief) · [Read the input and walkthrough](client-decision-brief/README.md)

## Make project progress visible

The newer Northstar weekly update is a first-party worked example from
share/artifacts. This section pairs a concrete decision request with a visual
comparison of completed sprint tasks. It keeps task progress separate from
launch readiness.

[![Weekly update showing a request for two QA days and task completion moving from six of twelve to nine of twelve.](previews/weekly-status-report.png)](previews/weekly-status-report.png)

[See the update and get the instructions](https://shareartifacts.dev/guides/weekly-status-report) · [Read just the update](https://shareartifacts.dev/examples/weekly-status-report) · [Project-management skill](../skills/create-project-management-artifact/SKILL.md)

The skill comes with a different example. All 12 staging checks passed,
but four billing decisions still block the customer portal pilot.
[See the portal update and try it with the six original notes](weekly-project-update.md).

## Show how a system works

A blueprint-style order flow shows the main path, two supporting systems, and
when the customer receives confirmation. Use the labeled arrows to follow the order. You can ask your agent for a different style.

[![Order flow through customer, checkout API, order log, fulfillment and warehouse, with inventory and operations support.](diagrams/checkout.webp)](diagrams/checkout.webp)

[Diagram vision and scope](../docs/diagram-vision.md) · [Workflow-diagram skill](../skills/create-workflow-diagram/SKILL.md)

## About these examples

Each example shows one way to structure and style the result. You can give your
agent a brand guide or describe the look you want. The full client brief and
one complete slide are shown here. The other screenshots show selected sections.
Read the text in the linked HTML or source notes.

The original report and explainer were inspected at desktop and 390/320px widths;
the deck was also checked slide by slide and in print.
[Validation and compatibility details](../docs/usage-and-validation.md#validation).

The onboarding slide preview was refreshed on December 24, 2026.
[Capture details and source provenance](previews/README.md). The existing blueprint
WebP is reused unchanged. The examples and previews are covered by the
repository's [MIT license](../LICENSE).

[Install a skill](../README.md#install) · [Try the complete sample](try-it.md)
