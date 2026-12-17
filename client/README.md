# client – frontend of the VRM Animation Editor

SvelteKit in SPA mode (`adapter-static` with a fallback page, `ssr = false`). Everything runs in the browser.

## Requirements

Node.js 24 or 26. With Node 25, `npm ci` fails because Vitest 5 does not support it.

## Commands

Run all commands inside `client/`.

| Command          | Purpose                                |
| ---------------- | -------------------------------------- |
| `npm ci`         | Install dependencies                   |
| `npm run dev`    | Start the dev server                   |
| `npm run check`  | Type check                             |
| `npm run lint`   | Check formatting (Prettier) and ESLint |
| `npm run format` | Fix formatting                         |
| `npm test`       | Run the tests once                     |
| `npm run build`  | Build static files into `build/`       |

Before every push: `npm run check`, `npm run lint` and `npm test`.

## Structure

| Path                                    | Content                                                     |
| --------------------------------------- | ----------------------------------------------------------- |
| `src/routes/+page.svelte`               | Start page                                                  |
| `src/routes/projects/[id]/+page.svelte` | Editor: toolbar, skeleton, 3D view, parameters, timeline    |
| `src/lib/state/editor.svelte.ts`        | Central editor state (project, avatar, selected bone, time) |
| `src/lib/components/editor/`            | Editor areas                                                |
| `src/app.css`                           | Base colours and spacing as CSS variables                   |

Imports from `src/lib` go through `#lib/...`. TypeScript files are imported with a `.js` extension, e.g. `#lib/state/editor.svelte.js`.
