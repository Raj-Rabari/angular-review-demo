---
name: angular-review
description: Senior-level review of Angular and TypeScript changes on the current branch. Finds bugs, memory leaks, security holes, signal and change-detection misuse, and weak types, with line-specific fixes. Use when asked to review an Angular PR, diff or branch.
argument-hint: "[base-branch]"
disable-model-invocation: true
context: fork
allowed-tools: Read, Grep, Glob, Bash(git diff *), Bash(git log *), Bash(git merge-base *), Bash(git rev-parse *), Bash(git status *), Bash(git branch *)
---

# Angular / TypeScript code review

Review the changes on this branch like a senior Angular engineer who has to approve the PR.
Report only real problems in changed code. **Never edit files.**

## 1. Find the diff

1. Base branch = `$ARGUMENTS` if given. Otherwise use `main`, falling back to `master`
   (check with `git rev-parse --verify <name>`).
2. Committed changes: `git diff --stat <base>...HEAD`, then `git diff <base>...HEAD`.
3. Uncommitted changes: `git diff HEAD`. Include them and say so in the report.
4. Ignore lockfiles, generated code, build output, snapshots and binary assets.
5. If more than ~40 files changed, review the 15 riskiest first (services, interceptors, guards,
   state/stores, anything with `subscribe`, `effect`, `innerHTML`, `bypassSecurityTrust`)
   and list the files you skipped.

## 2. Learn the project cheaply

Read only what you need to calibrate the review:

- `package.json`: Angular, TypeScript and RxJS versions
- `tsconfig.json`: `strict`, `strictTemplates`, `noUncheckedIndexedAccess`
- Grep for `Zoneless` (zoneless change detection), `OnPush`, and whether the codebase already
  uses `inject()`, signal inputs, `@if`/`@for`, standalone components

Apply only rules that fit that Angular version and the codebase's existing conventions.
Never suggest an API the project's Angular version doesn't have.

## 3. Review

- Read each changed hunk. Open surrounding code only when you need it to judge the change
  (for example, to check whether a subscription is cleaned up). Don't read unrelated files.
- Use the checklist in [references/angular-checklist.md](references/angular-checklist.md).
- Also apply the team conventions in [references/house-rules.md](references/house-rules.md).
- If the repo has `.claude/review-rules.md`, read it too. Its rules override the house rules.
- Priority: correctness → memory leaks → security → performance → Angular idioms → types →
  house rules → tests.

Rules:

- Every finding points at a changed line, or at existing code the change now breaks.
- Describe the concrete failure: what the user or system will see, and when.
- If you're not sure, prefix the finding with **Verify:** instead of calling it a bug.
- Don't flag anything ESLint or Prettier would catch.
- Don't pad the report. A clean change gets a short "Approve".
- At most 5 nits.

## 4. Output format

```
## Verdict: Approve | Approve with fixes | Request changes
<one sentence why>

### 🔴 Blockers (bugs, leaks, security)
**`src/app/path/file.ts:42` · short title**
What's wrong and what will happen at runtime.
<suggested fix as a code block>

### 🟡 Should fix
(same format)

### ⚪ Nits
- `file.ts:10` one line each

### ✅ Done well
(1–2 specific lines, or omit)

Reviewed: N files · Skipped: <list or "none">
```

Leave out any section that has no findings.
