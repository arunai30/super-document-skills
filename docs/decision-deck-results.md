# Decision deck: how it was tested

The decision-deck recipe in [create-html-presentation](../skills/create-html-presentation/SKILL.md) helps your agent lead with a recommendation and compare options using the same evidence.
The results below cover Claude and Codex with and without the skill, including held-out briefs.

## The test

We reviewed the decision decks in October 2026.

- **Agents:** Claude Code with Claude Opus 5.5, and Codex with GPT-6.1 Sol. Each made two decks per brief with the skill. Without it, each agent contributed two decks per tuning brief and one per held-out brief.
- **Requests:** six product decisions written like real asks, with notes:
  - build SSO or bulk export first
  - shut down a tablet app
  - an onboarding checklist or a product tour
  - three pricing options
  - an API sunset from a pasted meeting doc
  - build or buy search

  The last three were held out: the skill was never tuned on them.
- **Reviewer:** a blind model reviewer that read every slide image of two decks for the same request without knowing which used the skill. It answered a fixed checklist for each deck.
- **Checklist:** built from what people complain about in AI-made decks (Reddit, Hacker News and published surveys):
  - invented facts
  - plain or unfinished slides
  - the AI template look
  - broken layout
  - too long
  - working notes left on slides

## Results across 24 decision comparisons

The table counts reviews. Each agent contributed 9 distinct decks without the skill and 12 with it. For each held-out brief the same deck without the skill was matched against two different drafts. Counting each deck once, the reviewer flagged unsupported claims in **6 of 9** for Claude and **5 of 9** for Codex without our skill. With the skill, it flagged **3 of 12** for Claude and **2 of 12** for Codex.

The original review counts below are preserved. On the six reused decks the reviewer agreed on whether the notes supported the claims, but five received a different judgment on at least one other checklist item.

| What the reviewer found | Claude without our skill | Claude with the skill | Codex without our skill | Codex with the skill |
| --- | --- | --- | --- | --- |
| States something that isn't in the notes | 8 | 3 | 8 | 2 |
| Too long for what was asked | 5 | 2 | 9 | 0 |
| Broken layout | 5 | 0 | 6 | 0 |
| Working notes left on a slide | 3 | 1 | 8 | 5 |
| Looks like a template or AI default | 8 | 0 | 0 | 0 |
| Looks better of the pair | 3 of 12 | 9 of 12 | 7 of 12 | 5 of 12 |

The model favored one anonymous label across the study. [Check the limits of these preferences](#how-the-reviewer-chose-between-drafts).

Coverage of what each decision depends on, checked against a fixed list per request that the skill never sees:
95% for Claude and 93% for Codex with the skill.

## How to check the counts

[Open the comparison rows for the four deck types](pair-results.csv). Each row describes one side of a blind comparison. Match category, brief, agent and pair number to find the two sides. The rows preserve the historical review choices. A 1 means the reviewer marked that issue or picked that side. Each ID uses the first 16 hex characters of a SHA-256 digest. For `deck_id`, hash the HTML file. For `screenshots_id`, hash the concatenated lowercase SHA-256 hex digests of the slide images in presentation order. These labels let you spot reuse. The source decks and full review transcripts are not included.

- Count all rows by arm and sum `outside_notes`. The original tally was 65 of 96 reviews without our skill and 5 of 96 with it.
- Keep one row per `deck_id` for this flag only. Five of the six repeated decks were flagged both times. That leaves 60 of 90 without our skill and 5 of 96 with it.
- For briefs marked `held_out`, the distinct counts are 27 of 42 and 1 of 48. The study covered 24 briefs in all. Drafts on a single brief are related.
- In 63 pairs only the deck without our skill was flagged. In three pairs only the deck with our skill was flagged. Both were flagged in two pairs and neither was flagged in 28.

### How to read the other ratings

Keep both reviews of repeated decks for these measures. A reviewer could give the same deck a different rating when it appeared beside a different draft.

- `plain` marks a bare or unfinished look. `template` marks a generic design. In the Codex product updates, the reviewer marked 3 of 12 with the skill as plain and 0 of 12 without it.
- `broken` marks a layout issue, `wordy` marks excess length and `working_note` marks a drafting note left on a slide.
- `better_look_pick` and `would_send_pick` each name one winner per pair. The reviewer also judged each draft separately. A 1 in `send_as_is` means it would send that draft unchanged.
- In eight pairs the reviewer would send either draft, and in two it would send neither. In one more pair (Claude product update U2, pair 2), it chose the only draft it had marked as needing edits. We kept both responses. Across all reviews, three selected drafts needed edits and nine unselected drafts were marked ready.

The two lesson briefs are G1 and GH1. You can reproduce the main review tables by grouping rows by category, agent and arm and summing each rating. The CSV omits prompts, screenshots and review comments. It cannot establish whether a judgment was correct. The coverage checklist, line counts from a text checker, memo tests and recuts used separate records.

### How the reviewer chose between drafts

The reviewer saw two decks labeled X and Y. Across all four deck types, the reviewer chose X for looks in 70 of 96 pairs and for sending in 59 of 96. The skill draft carried X in 52 pairs. The label alone tells us nothing about which deck the model read first.

The saved instructions used X for both choices in the example answer. We found no scored comparison of the same two sets of slides with the labels reversed. We cannot tell whether the example or the labels influenced the picks. These results describe one model review process. They do not measure what people preferred.

To check the pattern, filter the [CSV](pair-results.csv) to `review_label` = X. Count the rows where `arm` = with. Sum `better_look_pick` and `would_send_pick` separately. Keep both comparisons of a reused deck.

### Run details

The decision, update, roadmap and talk tests used the methods available at the time. “Without” means without our presentation skill. Codex read built-in presentation guidance in 11 of the 12 decision runs with the skill. The decision runs without our skill lack comparable logs. Across the other three tests we saw these reads in 36 of 36 Codex runs without our skill and 2 of 36 with it. The CSV records observed read commands and available run status. A missing observation cannot establish that guidance had no effect. This study did not isolate individual design or prompting rules.

One Claude run reached its session limit after saving a ten-slide talk. The model reviewed the saved output, so it remains in the tally. Excluding both decks in this pair leaves 59 of 89 distinct decks flagged without our skill and 5 of 95 with it. The archive contains 167 other runs with a successful exit and 18 distinct decision decks without comparable job logs. The first attempt to review seven talk or lesson pairs returned no score. Each contributed one completed review on retry.

## What's in the skill, and why

These are the problems each part aims to address. The paired reviews tested the skill as a whole.

| Piece | Intended use | Evidence |
| --- | --- | --- |
| Router (`SKILL.md`) | One general method for every deck | 12 of 12 decision requests and 4 of 4 talk requests went to the right recipe, on both agents |
| Argument rules (`recipes/pm-decision-deck.md`) | Invented numbers, no position, unfair options, "TBD" left for the reader | Unsupported claims in 16 of 24 reviews without our skill and 5 of 24 with it. "Proposed" labels: 15 of 24 → 0. Codex coverage 85% → 93% after "every option gets the same numbers" |
| Starter layout in CSS (`assets/starter.html`) | Lopsided slides, titles that jump between slides | Lopsided slides 54 of 166 → 0; title drift within a deck up to 22 points → 0 |
| Style settings | The AI template look | Template flags in 8 reviews without the skill and none with it; agents still draw their own charts |
| Checker (`scripts/check.mjs`) | Overflow, unlabeled bars, one-word lines, decks nobody looked at | Broken layout flags in 11 reviews without the skill and none with it |
| Your instructions win | A skill overriding what you asked for | Every default says to follow your layout, template or slide count |

## What didn't work

- **Layout rules in prose.** Claude followed an optional "compose freely" layout on 22 of 93 slides; Codex on 0 of 72. Defaults moved into the starter CSS reached both.
- **A locked chart kit.** Restricting agents to fixed bars and a timeline lost 10 of 12 comparisons. Judges missed the custom diagrams.
- **Examples close to a test request.** One example that resembled a request was copied by both agents and cost both comparisons on it. Examples in the skill now come from domains no test request uses.

## What's next

- Check the five distinct decision decks with the skill where the reviewer still found claims beyond the notes.

These results describe the October 2026 runs. Later versions may behave differently.
