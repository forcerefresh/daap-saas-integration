# daap-saas-integration

SAAS platform integration for the DAAP editor. This private repo lives at `daap/integration/saas/` (gitignored in the parent) and provides all SAAS-specific hook implementations, API wiring, and build configuration.

## What this repo contains

```
integration/saas/
├── package.json                # build/dev scripts
├── vite.config.ts              # SAAS build config — delegates to daap root
├── .env                        # SAAS environment variables (API URLs, Recaptcha key, etc.)
├── platform-flags.ts           # IPlatformFlags values for SAAS
├── application.tsx             # Entry: imports @daap/application-saas
├── index.ts                    # Barrel: re-exports all hooks and platformFlags
├── hooks/
│   ├── ai-hook.ts
│   ├── document-type-hook.ts
│   ├── extensions-hook.ts
│   ├── library-media-hook.ts
│   ├── my-medias-hook.ts
│   ├── plugins-hook.ts         # Full plugin loading + management (axios /api/v1/plugins)
│   ├── project-hook.ts
│   ├── settings-hook.ts
│   └── template-hook.ts
└── utils/
    ├── load-extension.ts
    └── local-media.ts
```

## How it works

Scripts run `vite` from `daap/` root using daap's `node_modules`, passing this directory's `vite.config.ts` explicitly via `--config`. The `@platform` alias points to this directory so all `@platform/hooks/...` imports resolve to the SAAS implementations here.

The `daap` repo has no knowledge of SAAS — the build is always triggered from this repo.

## Prerequisites

- Node.js 18+
- `daap/` dependencies installed: `cd daap && yarn install`
- No separate `node_modules` needed here

## Setup

```sh
# From daap/ root, check out this repo into the expected location
git clone git@github.com:forcerefresh/daap-saas-integration.git integration/saas
```

## Commands

```sh
cd daap/integration/saas

npm run dev      # Vite HMR dev server at http://localhost:3001
npm run build    # production build → daap/dist/index.js
```

## Local development

```sh
cd daap/integration/saas
npm run dev
```

Open `http://localhost:3001`. Changes to any file in `daap/src/` or `integration/saas/` trigger instant HMR.

## Production build (used by CI)

```sh
cd daap/integration/saas
npm run build
```

Output: `daap/dist/index.js` — served by `daap-server` as the SAAS editor bundle.

## Environment variables (`.env`)

| Variable | Description |
|---|---|
| `VITE_APP_INTEGRATION` | `saas` |
| `VITE_API_URL` | SAAS backend API base URL |
| `VITE_SAAS_API_URL` | SAAS API URL (used by hook implementations) |
| `VITE_APP_RECAPTCHA_SITE_KEY` | Google Recaptcha v3 site key |
| `VITE_APP_LOGGER_LEVEL_*` | Logger verbosity per domain |

## Platform flags

| Flag | SAAS value | Description |
|---|---|---|
| `hasAccountUI` | `true` | Account tab, account button, session keepalive |
| `hasLibraryMedia` | `true` | Cloud media library tabs |
| `hasAiTextAssistant` | `true` | AI text assistant button in TextToolbar |
| `hasLayoutsButton` | `true` | Layouts panel button in toolbar |
| `hasHomeLinkInSearch` | `true` | Home/Docs nav in search |
| `hasWpSaveButton` | `false` | No WP save button |
| `hasWpHomePage` | `false` | No WP home page dropdown |
| `hasWpContainerClass` | `false` | No WP container CSS class |

## Adding a new platform-specific behaviour

1. Add a boolean field to `daap/src/integration/core/i-platform-flags.ts`
2. Set its value in this file (`platform-flags.ts`) and in `daap/integration/wp/platform-flags.ts`
3. Read it in the UI component via `const { platform } = useContext(IntegrationContext)`
