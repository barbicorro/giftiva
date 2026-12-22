# Architecture

Giftiva is a Next.js app split into modules, and each module has the same layers. Changing how one topic stores or shows its data does not touch the others.

## Layers

Dependencies go in one direction and `.oxlintrc.json` enforces it.

```mermaid
flowchart LR
  app --> modules --> shared --> core
```

| Layer | What it has | Rule |
| --- | --- | --- |
| `src/app` | Routes, pages, providers, the read API and the session check | Builds pages from modules |
| `src/modules` | One module per topic | Imports another module only through its `index.ts` |
| `src/shared` | UI, styles, theme and hooks | Never imports a module or the database |
| `src/core` | Supabase, TanStack Query, images, validation and `Result` | Depends on no other layer |

There is no `lib` or `utils` folder because those names accept anything. Each folder is named after what it does, and code that only one module or layer uses stays there. `src/core` keeps only what several layers or modules need. If something is part of the interface it goes in `src/shared`, and otherwise in `src/core`.

## Inside a module

```text
modules/gifts/
  domain/          entities and the repository interface
  application/     commands, queries and schemas
  infrastructure/  row model and Supabase repository
  presentation/    actions, hooks, components and views
  gifts.routes.ts  addresses of its pages
  gifts.module.ts  connects the use cases to a Supabase client
  index.ts         public API for the browser
```

`domain` depends only on `core`. `application` uses the interfaces from `domain`, so its tests run without a database. `presentation` reaches the database only through the actions and the read API. `index.ts` never exports actions, infrastructure or the `*.module` file because browser code can import it.

## Reads

The server loads the data before it renders, so the first view has no loading state. The browser then refreshes the same data through the API.

```mermaid
flowchart LR
  page["page.tsx"] -->|prefetch| module["*.module"]
  page -->|HydrationBoundary| view["view + useSuspenseQuery"]
  view -->|fetchJson| api["/api/*"]
  api --> module
  module --> query --> repository --> db[("Supabase + RLS")]
```

Each module keeps its own query keys next to its hooks. After a write, `useActionMutation` refreshes what is on the screen and marks the rest as old, so no module needs the keys of another one. An expired session sends the person to `/login` unless a sheet is open, because leaving would lose what they typed.

## Writes

Each write is a server action that validates its input and checks the session with `withSession`.

```mermaid
sequenceDiagram
  participant F as Form
  participant H as useActionMutation
  participant A as Server action
  participant C as Command
  participant S as Supabase
  F->>H: FormData
  H->>A: call
  A->>A: validate input and session
  A->>C: run
  C->>S: upload the new image
  C->>S: save the row
  C->>S: delete the old image
  A-->>H: Result
  H->>H: refresh what is on the screen
```

Row level security decides who can change each row. Supabase reports no error when a policy blocks an edit, so `writeRow` treats zero changed rows as a failure. If the row is not saved, the command deletes the new image.

Categories are fixed and the same for everyone. A migration loads them and the app can only read them, so a new one needs a new migration. The storage policy lets a signed-in person delete an image only when no row uses it.

## Standard ways to do things

| Task | Use |
| --- | --- |
| Read data in the browser | A `use-<name>.ts` hook with its `<name>.query-options.ts` |
| Read data before the page renders | A function from `src/app/_server/prefetch.ts` |
| Write data | A `use-save-<name>.ts` or `use-delete-<name>.ts` hook built on `useActionMutation` |
| Submit a form that saves data | `submitForm` from `src/shared/hooks/use-action-mutation.ts` |
| Save or delete a row with an image | `saveWithImage` or `deleteWithImage` from `src/core/images` |
| Link to a page | The `<name>.routes.ts` file of the module that owns the page |

The login and sign-up forms use `useActionState` because they end in a redirect and have no query to refresh.

## Pages

| Route | What it shows |
| --- | --- |
| `/` | Feed with what other people added |
| `/personas` | Everyone in the app |
| `/personas/[id]` | The gifts of a person and what to know about them. `?nuevo` opens the form for a new gift |
| `/configuracion` | Profile settings and sign out |
| `/invitacion/[codigo]` | Sign-up page for an invitation link |

The feed reads the `activity` view and it joins gifts, tastes and new people. The query leaves out the actions of the person who is looking.

## Invitations

`create_invitation()` returns a random code and stores only its hash, so a copy of the database does not let anyone join. The `create_person` trigger runs for every new account and uses up the code in the same transaction. If the code is missing, expired or used, the account is not created.

The check lives in the database because anyone can call the Supabase sign-up endpoint without the app.

## Add a module

1. Write the entity and the repository interface in `domain/`.
2. Add a migration with its policies and tests if the module needs a table.
3. Write the row model and the repository in `infrastructure/`.
4. Write the schemas, commands and queries in `application/`.
5. Connect them in `<name>.module.ts`.
6. Add the actions, hooks, components and views in `presentation/`.
7. Export the public parts from `index.ts`.
8. Add a route in `src/app/api/` and a `<name>.query-options.ts` file if the browser reads the data.

## Package security

The rules are in `pnpm-workspace.yaml`.

| Setting | What it does |
| --- | --- |
| `minimumReleaseAge: 4320` and `minimumReleaseAgeStrict` | Waits 3 days before it installs a new version |
| `trustPolicy: no-downgrade` | Fails if a package loses the signature or provenance it had |
| `blockExoticSubdeps` | Blocks indirect dependencies from git or a direct URL |
| `strictDepBuilds` and `allowBuilds: {}` | Blocks install scripts from every package that is not listed |
| `overrides` | Pins `zod` inside `@vercel/cli-config` |
