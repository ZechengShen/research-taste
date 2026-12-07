# Research Taste & Research Craft — maintenance instructions

This repository is the **public reading edition** of a cross-disciplinary scientific research course. Maintain the Markdown sources and the self-contained static HTML reader together.

## Editorial contract

- Preserve stable Part-local chapter IDs and the existing seven-part taxonomy. Add new lessons at the end of a Part or in a clearly designated advanced series; do not silently renumber existing links.
- Organize lessons around transferable abilities rather than individual celebrity profiles. Preserve understanding, explanation, curiosity, play and theory creation as independent valuable activities; do not require every exploration to have practical payoff, benchmark or deliverable. When facing anomalies, preserve established knowledge and identify the actual level of revision needed; compare explanation, scope, local extension and core replacement.
- Keep the course centered on original scientific questions, observations, derivations, established capabilities, mechanism, current and potential boundaries, and concrete extensions. Prefer constructive frontier exploration over reflexive caveats.
- Distinguish primary-source claims and data from teaching examples, reconstructed derivations, and new research hypotheses. Check original references when making substantive factual edits; do not invent quotations, experiments, or citations.
- Public examples must be independently meaningful across disciplines. Never import private project records, unpublished internal results, personal notes, credentials, local absolute paths, or chat exports. Do not commit personal editions or their contents even temporarily.
- Do not choose a content or code license on the owner's behalf. Preserve third-party attribution and applicable notices.

## Build and validation

- Edit `chapters/*.md` and `library/` first; avoid hand-editing the generated `index.html`.
- Install build dependencies in an isolated Python environment and use the pinned MathJax dependency in `package.json` (`npm ci` if a lockfile is present, otherwise `npm install`). Run `python build.py` and `python tools/validate_site.py` from repository root.
- Keep chapter sources and generated HTML in the same commit. Keep `.nojekyll` at repository root. Reading the HTML must not require network resources; external paper links are allowed.
- Test a desktop and mobile layout, internal navigation, search, read/unread state, representative interactive controls, formulas, and print view after material changes. Report which tests were actually executed.
- Update README and CHANGELOG with accurate chapter counts, version, and changes. When adding chapters, update `part_counts` in `build.py` and any catalog documentation. Retain the previous edition in Git history.
- For GitHub Pages use the confirmed publishing branch and path. Do not change repository visibility, overwrite unrelated files, or force-push without explicit authorization. Report commit and deployment URLs only after verifying them.
