# daap-saas-integration

SAAS platform integration for the DAAP editor. This private repo lives at `daap/integration/saas/` (gitignored in the parent) and provides all SAAS-specific hook implementations, API wiring, and build configuration.

## What this repo contains

```
integration/saas/
├── vite.config.ts              # SAAS build entry — sets root to daap/, @platform to this dir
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

`vite.config.ts` sets:
- `root: daapRoot` — Vite builds from `daap/index.html`
- `@platform` alias → this directory — all `@platform/hooks/...` imports resolve here
- `@daap` alias → `daap/src/` — lets hooks import daap-internal types
- `envDir` → this directory — loads `.env` with SAAS secrets

The build is triggered from this repo, not from daap. The `daap` repo has no knowledge of SAAS.

## Prerequisites

- Node.js 18+, Yarn
- `daap/` checked out at `../` relative to this repo (i.e., `daap/integration/saas/`)
- No separate `node_modules` — uses daap's dependency tree via the `root` setting

## Setup

From `daap/`:
```sh
git clone git@github.com:forcerefresh/daap-saas-integration.git integration/saas
```

## Building

From this directory:
```sh
cd daap/integration/saas
npx vite build
```

Or add a script to daap's `package.json` for convenience:
```sh
cd daap && node -e "require('child_process').execSync('vite build', {cwd: 'integration/saas', stdio: 'inherit'})"
```

## Local development (SAAS)

```sh
# From daap/integration/saas
npx vite serve   # Vite HMR dev server, runs on port 3001
```

Then open `http://localhost:3001`.

## Environment variables (`.env`)

| Variable | Description |
|---|---|
| `VITE_APP_INTEGRATION` | `saas` |
| `VITE_API_URL` | SAAS backend API base URL |
| `VITE_SAAS_API_URL` | SAAS API URL (used by hook implementations) |
| `VITE_APP_RECAPTCHA_SITE_KEY` | Google Recaptcha v3 site key |
| `VITE_APP_LOGGER_LEVEL_*` | Logger verbosity per domain |

## Platform flags

SAAS platform flags (`platform-flags.ts`):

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
