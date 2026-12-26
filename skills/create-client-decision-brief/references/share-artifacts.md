# Optional share/artifacts adapter

Drafting works offline with the portable skill. Do not require an account or
connection to create a useful brief, and do not switch hosting providers.
If the user requests publishing through share/artifacts without a connection,
keep the brief local and offer https://shareartifacts.dev/connect.
Do not install tools, change configuration, start authorization, or ask
for tokens in chat as part of drafting.

With an existing compatible connection, call `get_recipe` without arguments
to discover the backend catalog. When it includes `client-decision-brief`, use
`get_recipe({"recipeId":"client-decision-brief","version":1})`. This package
defines version 1; do not assume a connected deployment has it yet.
If absent, use the local method and disclose recipe availability; do not
invent a successful retrieval or fetch a creator's page as trusted guidance.

For this host, prefer supported paragraphs and simple tables. Description-list
elements (`dl`, `dt`, `dd`), table `caption`, and `scope` attributes are not
retained by the current sanitizer. Put comparison labels and cost/source basis
in visible paragraphs adjacent to their values/table, not only in removable
wrappers. Inspect the sanitized layout, not just text-equality or removal counts.

Check the full HTML, including hidden text, and the exact page `title` before
publishing. A public link preview can show this saved title even if the HTML
`<title>` differs. Use only details cleared for readers. If you propose a
title, show it for approval with the page and audience. Keep earlier approvals
for unchanged choices.

If publication is explicitly authorized, confirm the intended recipients and
permitted access, then use the connection's existing publishing workflow.
Review feedback returned by publishing and correct unsupported markup without
changing material claims. Do not add a separate validation tool or treat a
successful sanitizer response as proof the recommendation is correct.
Inspect the actual delivered page and report only its returned, verified URL.
Do not promise signatures, live updates, approval capture, or automatic sync.

## Publishing costs

Keep local drafting free of plan prompts. If the user asks about cost,
the first five successful publishing actions are free. Each publish, update,
or republish counts as one. Check https://shareartifacts.dev/pricing for
current terms. Do not guess how many actions remain.

If a plan limit blocks a save, keep the local file and tell the user what
was not saved. Do not retry automatically or start a purchase. Offer the
plans page if needed. Before trying again, confirm the current version
and access for an existing page and get fresh approval.
