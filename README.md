# archit-react

Production-ready React frontend (Vite, TypeScript, Tailwind, React Router v7, Redux Toolkit, RTK Query).

## Prerequisites

- **Node.js** 18+
- **pnpm** 8+

## Install

```bash
pnpm install
```

## Env

Copy `.env.example` to `.env` and set `VITE_API_BASE_URL` and `VITE_APP_ENV` as needed.

```bash
cp .env.example .env
```

## Scripts

| Script              | Description                   |
| ------------------- | ----------------------------- |
| `pnpm dev`          | Start dev server              |
| `pnpm build`        | Type-check + production build |
| `pnpm preview`      | Preview production build      |
| `pnpm lint`         | Run ESLint                    |
| `pnpm lint:fix`     | ESLint with auto-fix          |
| `pnpm format`       | Format with Prettier          |
| `pnpm format:check` | Check Prettier                |
| `pnpm type-check`   | TypeScript check              |
| `pnpm test`         | Run tests (Vitest)            |
| `pnpm test:watch`   | Tests in watch mode           |
| `pnpm prepare`      | Install Husky hooks           |

## Folder structure

```
src/
├── app/           # Router, store re-export, providers
├── components/    # common/ui (shadcn), layout
├── pages/         # Route-level screens
├── hooks/         # Global hooks
├── context/       # React contexts
├── constants/     # Routes, API, etc.
├── config/        # Env, i18n
├── lib/           # Pure utils (cn, validators)
├── utils/         # App-specific utils (errorHandler)
├── services/      # API client, logger
├── store/         # Redux store, baseApi, hooks
├── locales/       # i18n JSON
├── __tests__/     # Setup, render utils, mocks
├── types/         # Global types
├── theme/         # Design tokens
└── styles/        # globals.css
```

## Git and commits

- **Branch naming:** `<type>/<TICKET_ID>_<kebab-description>` (e.g. `feature/ABC-123_add-login`). See [CONTRIBUTING.md](CONTRIBUTING.md).
- **Commits:** Conventional Commits; pre-commit runs lint-staged and commitlint.

See [CONTRIBUTING.md](CONTRIBUTING.md) and `.cursor/rules/common-gitops-and-pr-rules.mdc` for full GitOps (PR creation, validation).
