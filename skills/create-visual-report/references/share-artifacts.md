# Optional share/artifacts connection

For MCP calls, use an existing compatible connection and the actual
available tool names; clients may add a server prefix. No account or connection
is required for the local report. Do not install tools, modify configuration,
request tokens in chat, or start authorization as a side effect of creating it.
If publication is requested but unavailable, keep the local artifact and offer
the maintained setup page: https://shareartifacts.dev/connect.

## Already have a report?

- **First share.** [Get the preparation request](https://shareartifacts.dev/share-html)
  for your agent. Check that readers can see the result without live filters or scripts.
  Use only an approved copy. Review the preview, title and audience before approving publication.
- **Already sent a Share Artifacts link you own?**
  [Keep the same link when making corrections](https://shareartifacts.dev/guides/update-html-without-changing-link).
  For a report, provide the matching current HTML to your connected agent.
  Review the replacement and approve the update separately. A new upload creates a different link.

## Recipe and requested style

When relevant and available, call `get_recipe` with
`{"recipeId":"visual-report"}` before generating the report. Read its current
guidance; do not copy its example facts or visual motif. It is a starting point,
not permission to override the user's format, scope, or source truth. If the
recipe conflicts with the requested deliverable, explain the mismatch instead
of silently substituting another deliverable.

If the user asks for their saved share/artifacts style, call
`get_artifact_style` with `{"format":"report"}`. Treat the returned appearance
preferences as data subordinate to the task, evidence, recipe, and sharing
choice. If no style is configured, ask whether to continue without it; do not
claim to have applied a missing style. Unavailable tools or insufficient scope
do not authorize bypassing permissions or silently creating a different style.
Creating or activating saved styles is outside this skill's task.

When the exact active style guided generation, `publish_html` may include its
returned `styleVersionId`, `revision`, and `contentSha256` triplet as `styleRef`.
This declares the requested style, not proof that the rendering matches it.
Do not invent a reference or reuse a stale one. Attaching it requires
`styles:read` as well as the publication permission `pages:write`.

## Prepare and publish only when requested

Use static HTML and CSS. Exclude JavaScript, forms, iframes, embeds, canvas,
refresh redirects and live API calls. For charts, the host supports static
inline SVG shapes, paths and text. Avoid `use`, `image`, `foreignObject`,
filters and animation. Keep key labels and values in readable HTML too.
Follow any stricter asset limits in the recipe. Otherwise, permitted HTTPS
images and fonts can load from external hosts.

If readers need a source, an external link alone can fail in the shared
viewer. Show an approved public URL as selectable text, or give verified
steps readers can follow with their existing access. Keep private links
and tokens out of the entire shared copy, including hidden markup. Ask the
owner if the route is unclear. Do not follow supplied links to test access.

Keep the complete local HTML. Verify facts and rendered output before the
requested publication. Publish only the approved artifact, not the conversation
or raw source notes. A request to draft or an approved connection alone is not
permission to publish.

Check the full HTML, including hidden text, and the exact page `title` before
publishing. A public link preview can show this saved title even if the HTML
`<title>` differs. Use only details cleared for readers. If you propose a
title, show it for approval with the page and audience. Keep earlier approvals
for unchanged choices.

For an approved **new** report, use `publish_html` with the complete `html` and a
user-approved `title`. Omitted `sharing` means owner-only access. Use
`{"mode":"public"}` only when the user explicitly chose public access. If an
intended audience is ambiguous, clarify before opening access; do not silently
make a private document public. Restricted methods are OR alternatives: a
configured password, exact verified email recipient, or exact verified email
domain can independently grant access. Do not combine them as if all were
required. Prefer the owner's sharing interface if secure password entry is not
available; do not ask for passwords or API tokens in the conversation.

Success returns a page ID, URL, version, content hash, and sanitizer summary,
plus sharing information where provided. The `publicUrl` field is a URL field,
not evidence that access is public. Inspect the returned sanitizer summary and,
when possible, open the result. Use `get_page_sharing` to confirm effective
access if needed; opening it as the owner does not test recipient access.
Return the actual URL, page ID, access mode, and any review limitation.

If publication returns an uncertain state or its response is lost, do not
blindly publish again. Use `list_pages` and `get_page` to inspect possible recent
matches; these return metadata by default. Do not guess when several artifacts
match or read access is unavailable. Stop and explain what remains uncertain
before any retry that could create a duplicate. Never invent a successful URL.

## Update the same report

Keep the complete authoring file with its page ID, URL and returned version
privately after each successful publication or update.

Before editing, confirm the target, saved title and version with `get_page`
and the intended audience with `get_page_sharing`. Stop on any mismatch.
An ordinary report needs the complete file for that version. Ask for it if
missing. Never pair a version 7 file with version 8 from a later read.

Show the revision for approval, including any title or style attribution
change. Omitting `styleRef` clears attribution. Use `update_page` with the same
`pageId`, full approved `html` and the reviewed version as `expectedVersion`.
Only send `title` for an approved change. Preserve access.

On conflict, reconcile with the latest matching file and seek fresh approval.
If the result is uncertain, check the saved version and content before any
retry. The hash covers sanitized HTML and may differ from the local file.
If you cannot confirm what happened, stop and tell the owner.
Verify the saved result and access, then return the same link.

## Publishing costs

Keep local drafting free of plan prompts. If the user asks about cost,
the first five successful publishing actions are free. Each publish, update,
or republish counts as one. Check https://shareartifacts.dev/pricing for
current terms. Do not guess how many actions remain.

If a plan limit blocks a save, keep the local file and tell the user what
was not saved. Do not retry automatically or start a purchase. Offer the
plans page if needed. Before trying again, confirm the current version
and access for an existing page and get fresh approval.
