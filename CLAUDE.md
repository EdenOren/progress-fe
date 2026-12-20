# Progress frontend

Angular 21 frontend for Progress, a web app to track workouts and a daily body log. The product spec is `../PRD.html`. The current phase is **frontend with mock data**: every page and flow runs on mock data, and the real API comes later.

## Stack

Angular 21 (standalone components, signals), SCSS, Angular Material, reactive forms, Lucide icons (`lucide-angular`), `ngx-infinite-scroll`.

## Commands

- `npm start`: run the dev server (`ng serve`).
- `npm run build`: build the app.
- `npm test`: run the unit tests (Vitest).
- `npm run lint`: lint the TS and HTML files (angular-eslint).
- `npm run format`: format `src/` with Prettier (`npm run format:check` only checks).

## Structure

```
src/app/
├── core/                 # root-injected services: auth, data, more
│   └── data/[service]/   # one data service, with a model file for its interfaces
├── shared/               # UI: buttons, menus, etc.
├── features/
│   └── [feature]/
│       ├── models/
│       ├── enums/
│       ├── helpers/
│       ├── facades/
│       ├── components/
│       └── routes/
└── mockdata/             # mock data only; deleted whole when the real API is connected
```

## Environments

- `src/environments/environment.development.ts` is used by `ng serve`; `environment.ts` is used by `ng build`.
- Read settings (such as `apiUrl`) from `environment`; never hard-code a URL.

## Architecture

- Data flows: component → facade (feature) → service (core) → mockdata.
- Smart components talk to facades. Dumb components only take inputs and send outputs.
- Facades do the real work: state and calls to services.
- Forms are reactive forms.
- Lookups (body parts, set statuses, rep templates) are loaded once after login and kept in global state.
- The active workout is global state.

## Code guidelines

- Use simple English (ASD-STE100) for prompts, variable names and function names.
- Give self-explanatory names. Add a comment only where it is needed to understand the code.
- Put spaces inside braces: `{ a, b }`, not `{a, b}`.
- One method has one responsibility.
- Use existing methods and files before you add new ones.
- When you plan, start with the simple solution. Add more checks only if they are needed.
- Always use types. Use interfaces for object shapes.
- Never use `any`. Use a real type, or `unknown` and narrow it.
- Prefer short arrow functions: `(x) => x`, not `(x) => { return x }`.
- Never nest `pipe`s. Use one flat pipe.
- Components always use separate files: `.ts`, `.html` and `.scss`. No inline templates or styles.
- Use enums for fixed sets of values, not string unions. Never put a comma after the last enum item.
- Use a `Map` for lookups (for example status → icon and label).
- Put shared interfaces in `shared/models/` and shared enums in `shared/enums/`.
- Put a component's constants (sizes, limits) in its own `<name>.const.ts` file. No magic numbers.
- CSS classes use BEM: block = the component name, `block__element`, `block--modifier` (for example `status-marker`, `status-marker__set-number`, `status-marker--skip`). Name classes by what they are, not how they look; put type styles on them with the typography mixins.
- Class member order: variables, lifecycle hooks, getters, private methods, protected methods, public methods.

## UI

Follow `docs/DESIGN.md` for all UI work. Use theme roles (`var(--mat-sys-*)`), app tokens (`var(--app-*)`) and the type mixins from `src/styles/_typography.scss` (`@use 'styles/typography';` then `@include typography.number-md;`); never hard-code colours, spacing or font sizes. Icons are Lucide only (`lucide-angular`).

## Backlog workflow

Every feature comes from a story in `../BACKLOG.html` (keys `PRG-<n>`). Story status lives in `../backlog-state.json`, the file the backlog page links to (Open JSON file).

- Start work on a story → set it to In progress (`prog`).
- After its PR is merged into `development` → set it to QA (`qa`).
- After testing (manual or AI) on `development` is done **and the user approves** → set it to Done (`done`).
- On every status change, update `../backlog-state.json`:
  - `status["<n>"]` gets the new value (`prog`, `qa` or `done`; a story in To do has no entry).
  - Set `updated` to the current ISO time.
  - Add a `log` entry: `{ "t": "<ISO time>", "action": "status", "story": "PRG-<n>", "from": "<label>", "to": "<label>" }`. Labels: To do, In progress, QA, Done.
- Never move a story to Done without the user's approval.

## Git: branches, commits and PRs

- Never commit or push without the user's approval. Show what will be committed and ask first.
- Two long-lived branches: `development` and `master`.
- One branch per story: `progress/PRG-<n>` (for example `progress/PRG-123`), made from `development`; its PR goes into `development`.
- Never push to `development` or `master` directly: always make a branch and open a PR (GitHub blocks direct pushes). `development` is the default branch.
- At the end of each sprint, `development` is merged into `master` through a PR.
- Commit message and PR title are one line only: `<type>(<area-in-app>): <main work> [PRG-<n>]`.
  Example: `feat(daily-log): add daily log form [PRG-123]`.
- Types: `feat` (new work), `fix` (bug fix), `docs` (docs only), `refactor` (no behaviour change). Use `chore` only when nothing else fits.
- Area for setup work: `setup` or `angular`.
- `progress-fe` and `progress-be` are separate git repositories.
- Never write details: no commit body, no PR description.
- Never add a Co-Authored-By line or any Claude attribution to commits or PRs.
