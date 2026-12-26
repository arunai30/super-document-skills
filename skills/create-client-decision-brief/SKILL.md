---
name: create-client-decision-brief
license: MIT
description: Create a client-facing brief for a pending choice from consultant notes, options, quotes, and evidence. Use when a client needs to assess a recommendation and authorize a next step; not for recording an already-made decision or replacing a contract or approval workflow.
---

# Create a client decision brief

Optional example for readers · [Compare two estimates and see the source notes and skill files](https://github.com/arunai30/super-document-skills/blob/main/examples/client-decision-brief/README.md)

Tell the client what to decide, the tradeoff and what approval would allow.
No account, connection or special tool is required. Keep the requested format,
including email, Word, PDF or slides. Otherwise write a self-contained static HTML brief.

Read [the decision method](references/method.md) before drafting. It is the
method for the first-party `client-decision-brief` recipe. When explaining or
revising it, read [evidence and limits](references/evidence.md). It cannot
guarantee a correct decision.

The optional [HTML starter](assets/brief.html) supplies structure only.
Replace placeholders, remove unused sections and match the actual number
of options. Follow the requested style. Align comparisons to show tradeoffs
and avoid repeating prose across decorative cards.

Keep real text, semantic headings, language/title/viewport metadata, embedded
CSS, accessible contrast, and a clear narrow-screen reading order. Use static
HTML without JavaScript, forms, SVG, canvas, frames, remote assets, live calls,
or automatic refresh. Normal audience-safe source links are fine. Important
conditions must remain visible without opening a disclosure. Include useful
print styling; the page must not imply it captures a signature or approval.

Inspect the rendered result on desktop and a narrow screen, including 320px
where practical, plus print when useful for the recipient. Check long labels,
comparison mappings, keyboard navigation, and the actual sanitized result when
available. Fix defects and re-render. Disclose checks that could not be run.
For another requested format, review that format instead of forcing HTML.

Return the draft and the few unresolved questions that materially change the
decision. Read [the optional sharing adapter](references/share-artifacts.md)
only when recipe retrieval or publishing through share/artifacts is relevant.
Creating the brief does not authorize sending, publishing, changing access,
committing files, or making the client's decision.
