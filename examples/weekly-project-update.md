# Weekly project update from six notes

**All 12 invitation checks passed. Can the pilot start on 18 September?**

The team still needs four billing decisions from Finance before it can finish
the security review. The target is at risk. Nobody has moved the date.

This fictional report comes with the [project management skill](../skills/create-project-management-artifact/SKILL.md).
Check the decision against notes S4 and S6 below.

[![Customer portal update. Nina in Finance needs to confirm four billing rules by noon ET on 15 September.](previews/portal-weekly.png)](previews/portal-weekly.png)

[Open the HTML file on GitHub](../skills/create-project-management-artifact/assets/weekly-update-example.html),
choose **Download raw file** and open the downloaded file in a browser.
Expand **Source notes** at the bottom to see the evidence behind each claim.

## Try the same project

If you already have the skill, skip to the request. Otherwise, run one
command in your project. **Back up any edits or extra files in the installed
skill folder first.** Reinstalling can replace the whole folder.

**Codex**

```sh
npx skills add arunai30/super-document-skills --agent codex --skill create-project-management-artifact --copy
```

**Claude Code**

```sh
npx skills add arunai30/super-document-skills --agent claude-code --skill create-project-management-artifact --copy
```

## Request and source notes

Copy this into your agent. This practice request uses the report’s original
notes. Your draft may look different. You can keep it on your computer
without a Share Artifacts account.

```text
Use create-project-management-artifact to write a weekly update for
product and engineering leads for 7–11 September 2026. Can we start
the customer portal pilot on 18 September? Account for last week’s
commitments and show what still needs a decision. Keep the result in
a local static HTML file. Use only the fictional notes below. Do not
publish or send anything.

S1 · Previous update, 4 Sep. Target: pilot with 20 customers on 18
Sep. Maya commits to validate the invite flow in staging by 9 Sep.
Dev commits to finalize the role matrix by 10 Sep. Isha commits to
obtain support-lead approval of the pilot guide by 11 Sep.

S2 · QA note, 9 Sep. Maya: all 12 agreed invite-flow staging checks
passed. No production release or customer outcome measurement yet.

S3 · Support note, 11 Sep. Isha: support lead approved the pilot
guide today. Customer use has not been measured.

S4 · Permissions note, 11 Sep. Dev: 14 of 18 role rules agreed; four
billing-role decisions outstanding. The matrix was not finished by
10 Sep. Security review is blocked on these decisions. Nina is the
Finance decision-maker and has been asked to confirm the rules by 15
Sep, noon ET. No revised review completion date confirmed.

S5 · Next-week plan, 11 Sep. Maya agrees to run an invite-flow-only
internal rehearsal on 16 Sep. Dev will resume the permissions review
after the role rules are approved; its finish date remains
unconfirmed.

S6 · Risk review, 11 Sep. If Finance misses the 15 Sep noon ET
checkpoint, the team may not complete security checks before the 16
Sep go/no-go review, putting the 18 Sep target at risk. No launch
reschedule agreed. Core-only pilot without billing proposed as a
fallback; scope and approval unresolved.
```

Check your draft against the notes. Does Nina have a deadline? Is the
16 September rehearsal limited to invitations? Has anyone approved a
pilot without billing? S4 gives the deadline, S5 limits the rehearsal
and S6 leaves the fallback open.

## Use your own notes

Replace the entire request above with this one. Add only notes you can share
with your agent. Include last week’s commitments so the reader can see
what changed.

```text
Use create-project-management-artifact to draft a weekly update.
Ask me who will read it and which dates it covers. Compare the
commitments in my notes with what happened. Show the outstanding
decision, owner and deadline where my notes give them. Flag gaps.
Save a local static HTML draft. Do not send or publish it.
```

For a different example with an email to send alongside the report,
[see the Northstar weekly update](https://shareartifacts.dev/guides/weekly-status-report).
If you decide to share your draft, review its source notes and title first.
[Choose who can open a private link](https://shareartifacts.dev/guides/share-html-privately).
