---
name: pleaver-workflow
description: Orchestrator for all development work on the Bogeulbogeul (Pleaver) user web — issue → branch from develop → implement by convention in small commits → web QA (build, rendering marks, SEO/i18n smoke, boundary checks) → PR (template, assignee, reviewer, labels) → code review → review response (reply with commit hash, resolve). ALWAYS start here when asked to change code in this repo: implement a feature or page, build a screen, integrate an API, add SEO/OG, fix a bug, refactor, change config. Also covers follow-ups such as "continue the work", "run again", "QA again", "apply the review", "open the PR", "finish the rest", "revise/improve the previous work" (Korean: "구현해줘", "만들어줘", "페이지 추가", "고쳐줘", "이어서", "다시 검증", "리뷰 반영", "PR 올려줘"). Answer simple questions unrelated to code changes directly.
---

# Bogeulbogeul web development workflow

## Language

- Talk to the user in **Korean**.
- Everything that goes to GitHub or git is **Korean**: issue and PR titles/bodies, review comments, replies, PR comments, commit messages. The Korean templates in the skills below are the required output formats.
- Instructions to sub-agents may be in English, but restate this language rule in every agent prompt.

## Execution mode

**Sub-agent pipeline (generate → verify → review).** Different agents implement, verify, and review, so each check stays independent. State is shared through GitHub (issues, PRs, review threads) and the git branch; the web-qa report is passed back to fe-developer through the orchestrator — no intermediate files needed.

| Agent                       | Definition                        | Phases                                     |
| --------------------------- | --------------------------------- | ------------------------------------------ |
| fe-developer                | `.claude/agents/fe-developer.md`  | 3 implement, 4 QA fixes, 8 review response |
| web-qa                      | `.claude/agents/web-qa.md`        | 4 QA                                       |
| code-reviewer               | `.claude/agents/code-reviewer.md` | 7 code review                              |
| Orchestrator (main session) | this skill                        | 0–2, 5–6, user confirmations               |

Always call agents with the `Agent` tool using `subagent_type: "general-purpose"` and `model: "opus"`, and start the prompt with "Read `.claude/agents/<name>.md` and work in that role." For small changes (1–2 files, 1–3 commits, no new route) the main session may implement and QA itself, following the same skills.

## Phase 0: Context check

```bash
git status --short && git branch --show-current
gh pr status
```

| Situation                                            | Start at                 |
| ---------------------------------------------------- | ------------------------ |
| New work request                                     | Phase 1                  |
| Work branch has commits, no PR ("continue")          | Phase 3 (re-invoke) or 4 |
| "Verify/QA again"                                    | Phase 4                  |
| PR exists, "review it"                               | Phase 7                  |
| PR has unresolved review threads, "apply the review" | Phase 8                  |
| Partial change to previous result                    | Re-run only that phase   |

If the working tree has uncommitted changes, ask the user what they are before doing anything — so you never overwrite someone else's work. Ignore a re-added `AGENTS.md` Next.js block from `next dev` (commit it with the work, per its own note).

## Phase 1: Issue (required before any work)

Use the `github-issue` skill. Reuse a related open issue if one exists; otherwise create one from the template. Never change code without an issue. Pull the relevant section from the Notion feature spec (기능명세서) into the issue's 참고 when the user gives one.

If the request depends on an open product decision (PG provider, web sponsorship, media server, cookie domain, push), ask the user before creating the issue.

## Phase 2: Branch

Follow the branch rules in the `git-commit` skill:

```bash
git checkout develop && git pull origin develop
git checkout -b feature/<issue-number or FN-ID>-<english-description>
```

## Phase 3: Implement (fe-developer)

Input: issue number and body, branch name, related spec info. The agent returns small commits, the rendering mark per route, and a report.

If the report lists implementation options, ask the user and re-invoke. Pass "follow-up issue suggestions" to the user in the Phase 6 report.

## Phase 4: QA (web-qa → fe-developer loop)

1. Invoke web-qa with the branch, issue number, and fe-developer's intended rendering per route.
2. If the report says 수정 필요, pass the problems to fe-developer (QA-fix mode), then re-invoke web-qa. Up to 2 rounds; then report the remaining problems to the user and ask how to proceed.
3. The orchestrator also verifies directly (don't trust reports alone):

```bash
npm run lint && npm run lint:fsd && npm run typecheck && npx prettier --check . && npm run build
git log --oneline origin/develop..HEAD
```

If a commit is too big or badly formatted, re-invoke fe-developer to clean it up. Skip agent-based QA only for changes with no route, data, or UI impact (docs, config) — the direct checks still run.

## Phase 5: PR

Use the `github-pr` skill. Pushing and opening a PR is visible to teammates, so show the user the commit list and PR title before creating it (proceed directly if the user already said "open the PR too"). Include the QA summary (route marks, smoke result) in 작업 내용 or 리뷰 요청사항. After creation, check CI with `gh pr checks <number> --watch`.

## Phase 6: Report

Tell the user (Korean): PR URL, what was built, route rendering, QA result, follow-up issue suggestions, and anything not verified.

## Phase 7: Code review (code-reviewer, on request)

Run when the user wants a review or asks to review a teammate's PR. Input: PR number. Report the returned `[필수]` list to the user.

## Phase 8: Review response (fe-developer, response mode)

1. The orchestrator collects unresolved threads with `threads.mjs list` and drafts a classification: apply / decline / answer.
2. If a `[필수]` item would be declined or a design direction changes, confirm the classification with the user.
3. Pass the PR number and confirmed classification to fe-developer. The agent commits → pushes → replies with hash + resolves (applied) / replies with reason (declined).
4. If fixes touched routes or data, run Phase 4's direct checks again.
5. Report the result table to the user and re-request review from the reviewer.

## Error handling

| Situation                             | Response                                                                                             |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Agent fails                           | Re-invoke once. If it fails again, stop that phase and report the cause to the user                  |
| Checks/QA fail                        | Re-invoke fe-developer to fix. After 2 rounds, report to the user                                    |
| Build fails on Cache Components rules | Fix the Suspense/cache boundary (`nextjs-rendering`); never make a public page dynamic to silence it |
| Script rejects for format             | Fix per the message and re-run (never `--no-verify` or bypass checks)                                |
| CI fails                              | Read logs (`gh run view --log-failed`) and commit a fix                                              |
| gh auth error                         | Ask the user to run `! gh auth login`                                                                |

Never merge — a human merges (Squash merge) after review approval.

## Test scenarios

**Happy path** — "동물 상세 페이지 만들어줘 (FN-xx)"

1. Phase 0: on develop, clean → new work
2. Phase 1: issue #N `[feat] 동물 상세 페이지 구현` (label feat, assignee self)
3. Phase 2: `feature/N-animal-detail`
4. Phase 3: commits e.g. `feat: 동물 상세 조회 API 추가` → `feat: 동물 상세 화면 추가` → `feat: 동물 상세 메타데이터·OG 이미지 추가` → `feat: 동물 상세 라우트 연결`; intended rendering ◐ (ISR, `cacheLife('minutes')`)
5. Phase 4: web-qa finds en key missing for `animal.metaTitle` → fe-developer `fix: 동물 상세 영문 번역 추가` → web-qa passes (build ◐, smoke OK)
6. Phase 5: PR `[feat] 동물 상세 페이지 구현`, closes #N, reviewer and label set automatically

**Error path** — the logged-in sponsorship badge was read with `cookies()` inside the cached detail component

1. Phase 4: build fails / web-qa flags user data in `'use cache'` as 심각도 높음
2. fe-developer moves the badge into a client island (Pattern D) as its own commit
3. web-qa re-run passes; the PR body notes the change in 리뷰 요청사항
