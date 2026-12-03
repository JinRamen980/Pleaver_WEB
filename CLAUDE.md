@AGENTS.md

## Language

- Reply to the user in **Korean**.
- Everything posted to GitHub or git is written in **Korean**: issues, PR titles/bodies, review comments, review replies, PR comments, commit messages.
- Harness files under `.claude/` (skills, agents, scripts) are written in English. Korean templates inside them are output formats — keep them in Korean.

## Harness: Bogeulbogeul web development workflow

**Goal:** Run issue → branch → convention-compliant implementation in small commits → web QA (build rendering, SEO/i18n smoke, boundary checks) → PR (template, assignee, reviewer, labels) → code review → review response (reply with commit hash, resolve) consistently by the team's rules — the same git/PR rules as `Pleaver_APP`.

**Trigger:** Use the `pleaver-workflow` skill for any request that changes code in this repo (feature, page, bug fix, refactor, config change), creates issues/PRs, verifies work, reviews code, or responds to reviews. An issue must exist before any work starts. Simple questions can be answered directly.

**Change log:**

| Date       | Change                                                                                                  | Target | Reason |
| ---------- | ------------------------------------------------------------------------------------------------------- | ------ | ------ |
| 2026-12-03 | Initial setup — APP harness ported; web skills (rendering, SEO, auth, forms, QA) and web-qa agent added | All    | -      |
