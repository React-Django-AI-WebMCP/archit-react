# Contributing

## Branch naming

Use the format: **`<type>/<TICKET_ID>_<kebab-description>`**

- **type:** `feature`, `fix`, `hotfix`, `chore`, `docs`, `refactor`
- **TICKET_ID:** Your ticket/issue ID (e.g. `ABC-123`)
- **description:** Short kebab-case summary (e.g. `add-login-form`)

Examples:

- `feature/ABC-123_add-oauth-login`
- `fix/BUG-42_fix-overlap`

Protected branches (`main`, `master`, `develop`) are allowed; other branches are validated by the prepare-commit-msg hook.

## Commit messages

Follow **Conventional Commits**:

- **Format:** `type(scope): subject` (optional: `<TICKET_ID> type(scope): subject`)
- **Types:** `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`
- **Subject:** Imperative, max 100 characters

Commitlint runs on `commit-msg` and will reject invalid messages.

## Pre-commit

On each commit, Husky runs:

1. **lint-staged** — ESLint (with fix) and Prettier on staged files
2. **commitlint** — Validates the commit message

Ensure `pnpm prepare` has been run (`pnpm install` does this) so hooks are installed.

## Full GitOps

For branch creation, validation, commit, push, and PR creation, see `.cursor/rules/common-gitops-and-pr-rules.mdc`.
