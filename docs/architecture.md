# Architecture

Regaloteca is a Next.js app split into modules, and each module has the same layers. Changing how one topic stores or shows its data does not touch the others.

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
| `src/core` | Supabase, TanStack Query, images, reading other websites, calendar, pagination, validation and `Result` | Depends on no other layer |

There is no `lib` or `utils` folder because those names accept anything. Each folder is named after what it does, and code that only one module or layer uses stays there. `src/core` keeps only what several layers or modules need. If something is part of the interface it goes in `src/shared`, and otherwise in `src/core`.

## Inside a module

```text
modules/gifts/
  domain/          entities, their limits and the interfaces of what is outside
  application/     commands, queries and schemas
  infrastructure/  row model and Supabase repository
  presentation/    actions, hooks, components and views
  gifts.routes.ts  addresses of its pages
  gifts.module.ts  connects the use cases to a Supabase client
  index.ts         public API for the browser
```

`domain` depends only on `core`. `application` uses the interfaces from `domain`, so its tests run without a database. `presentation` reaches the database only through the actions and the read API. `index.ts` never exports actions, infrastructure or the `*.module` file because browser code can import it. A limit that a form also needs, such as the length of a name, is in `domain` so the browser does not download zod.

Every file with a React component ends in `.component.tsx` and has the name of its component, such as `gift-menu.component.tsx`. The only exceptions are the files that Next.js finds by name, such as `page.tsx`. A component that two modules need, or that knows nothing about gifts or people, goes in `src/shared/ui`.

`presentation` also has pure functions that prepare data for the screen, such as `describeGift` and `datesFrom`. They are there and not in `application` because they use names, colors and texts of the interface.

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

Each module keeps its own query keys next to its hooks. After a write, `useActionMutation` refreshes what is on the screen and marks the rest as old, so no module needs the keys of another one. `withSession` also clears the pages that Next.js loaded ahead, because they hold the data from before the write. An expired session sends the person to `/login` unless a sheet is open, because leaving would lose what they typed.

### Pages of data

The feed and the gifts arrive in pages because a long list makes the first view slow. `src/core/pagination` has the cursor, which is the date and the id of the last row. The date is when it was added, or when it was received in the past gifts. A cursor stays correct when someone adds a row while another person scrolls.

The database searches and filters the gifts because the browser has only some of them. `gifts.search_text` holds the text without accents, and `normalize_text()` must give the same result as `normalizeText`. `summarize_gifts()` returns the count and the categories of the whole list without its rows.

The owner of a list can feature up to 6 gifts with `feature_gift()`. `listGifts` puts them at the start of the first page, so they stay out of the cursor. They follow the same search and filters.

Friends load all at once because the name and color of each author come from that list.

`Hydration` gives the browser what the server loaded, except the queries that are on the screen. Those refresh by themselves, and replacing them would cut a long list back to its first page.

## Writes

Each write is a server action that validates its input and checks the session with `withSession`, except the ones that sign in, sign up and sign out.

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

Row level security decides who can see and change each row. Supabase reports no error when a policy blocks an edit, so `writeRow` treats zero changed rows as a failure. If the row is not saved, the command deletes the new image.

`src/core/supabase/database.types.ts` has the types of every table, view and function. `pnpm db:types` writes it from the local database, so nobody edits it by hand. Use the `Db` client from `src/core/supabase/client.ts`, which knows those types, so a wrong column name does not compile. The row of each model comes from `Tables`. A `*Facts` type adds only what the database ensures and the generator cannot see, such as the values of a `check` or the columns of a view that are never empty. GitHub runs every migration on an empty database in each pull request and fails if the types are old.

Categories are fixed and the same for everyone. A migration loads them and the app can only read them, so a new one needs a new migration. The storage policy lets a person delete an image from their list or the list of a friend only when no row uses it.

## Standard ways to do things

| Task | Use |
| --- | --- |
| Read data in the browser | A `use-<name>.ts` hook with its `<name>.query-options.ts` |
| Read data before the page renders | A function from `src/app/_server/prefetch.ts` |
| Write data | A `use-save-<name>.ts` or `use-delete-<name>.ts` hook built on `useActionMutation` |
| Read a list that can grow | `toPage` on the server and `pagesOf` with `LoadMore` in the browser |
| Submit a form that saves data | `submitForm` from `src/shared/hooks/use-action-mutation.ts` |
| Save or delete a row with an image | `saveWithImage` or `deleteWithImage` from `src/core/images` |
| Link to a page | The `<name>.routes.ts` file of the module that owns the page |

The login, sign-up and accept invitation forms use `RedirectForm` because they end in a redirect and have no query to refresh.

## Pages

| Route | What it shows |
| --- | --- |
| `/` | Feed with what other people added, and the nearest dates |
| `/fechas` | Birthdays of your friends and your events. Events are created and edited here |
| `/personas` | Your friends |
| `/personas/[id]` | The gifts of a friend or your own and what to know about them. `?nuevo` opens the form for a new gift in that list |
| `/por-regalar` | The gifts you said you will give, grouped by person |
| `/configuracion` | Form to edit your profile, with a live preview of your paper |
| `/login` | Sign-in page |
| `/registro` | Sign-up page for someone without an invitation |
| `/invitacion/[codigo]` | Sign-up page for an invitation link, or a button to accept it with an open session |

`?agregar` opens the form for a gift in your own list over any page with the menu. In the list of a friend, the same button opens `?nuevo`, so the gift is for them. It is a parameter so the back button closes the form.

The feed reads the `activity` view and it joins gifts, tastes and new people. The query leaves out the actions of the person who is looking.

## Installed app

`src/app/manifest.ts` describes the app for the phone, with its icons and shortcuts. The shortcuts are in `src/app/shortcuts.ts`, and `src/app/icon-shortcut/` draws the icon of each one. `public/sw.js` is the service worker, and it only shows its own screen when a page opens without a connection.

It does not store pages, data or photos. They depend on the session, and they would stay on the phone after signing out. That screen is inside `sw.js`, so phones update it by themselves when it changes.

## Friends and visibility

A person sees only their own data and the data of their friends. `visible_people()` returns those ids and every read policy uses it, so a new table that belongs to a person needs the same check.

Whoever added a gift always sees it, and so does the owner of the list unless `is_surprise` is on. `gifts.visibility` decides who else sees it.

| `visibility` | Who else sees the gift |
| --- | --- |
| `friends` | Every friend of the owner |
| `chosen` | The people in `viewer_ids` who are friends of the owner |
| `private` | Nobody |

A surprise exists only in the list of someone else. The policy hides it from the owner, so it is also missing from their feed and their gift count. The form offers only friends in common because the others could not open the list. `describeAudience` writes who sees each gift with their names, and `AudienceBadge` shows it on the photo of the gift.

A friend can say that they will give a gift. The claim is in `gift_claims` and not in `gifts`, because the owner reads the row of the gift. Its policy hides every claim from the owner, and from a friend of the owner who is not a friend of whoever made it. `is_claimed()` ignores that policy, so the owner knows that someone will give the gift and does not buy it. `claimed_by()` follows the policy, so the owner never knows who. If whoever added the gift hides it from whoever claimed it, a trigger releases the claim. If the owner hides it, the claim stays, because seeing it disappear would tell them who made it. For the other friends, `describeGift` and the `activity` view leave out the price of a claimed gift. The API still returns it, because it is a courtesy and not a secret. The view also has `has_price`, so the feed does not say that a gift has no price when it is only hidden. `is_claimed` and `claimed_by` are also in the view, so a friend can claim a gift from the feed.

A copied gift gets its own copy of the photo. Each photo belongs to one row, and the app deletes the photo with that row.

`/api/images` sends each photo without its white margins, and the saved file keeps them. Browsers keep an image for a year, so raise `DELIVERY` in `src/core/images/image.ts` when the way of sending it changes.

A photo follows the rule of the row that uses it. `is_image_visible` runs with the permissions of the person who looks, and `is_image_used` ignores them. Without that difference a hidden photo would look unused and a friend could delete it.

The app never writes to `friendships` directly. A friendship starts with an invitation and ends with `remove_friend()`.

## Gifts from a link

The form of a gift reads the link of a store through `/api/products` and fills in what is still empty. What the person typed always wins, and nothing is saved until they save the gift.

The server reads JSON-LD, the data that stores publish for Google, and Open Graph, the data behind the preview of a link. Both are standards, so there is no code for a specific store. A page that does not say it is a product is ignored, because its name and photo would be the ones of the store. Then the name comes from the words of the link, as with Mercado Libre, which asks servers to sign in. A price without a currency or in another one is also ignored.

Anyone can write a link, so the server opens it only with `download` from `src/core/web`. It connects only to public addresses on the usual web ports, and it checks each connection because a link can redirect to a private one. It also has a limit of time and size, and `readMetadata` goes through the page once without building its tree, so a page made to block the server cannot do it. The photo arrives as a JPG in the same answer, and it is stored only when the person saves the gift.

![The form when it is empty, reading, filled in and with a store that cannot be read](images/gift-from-link-phone.png)

## Dates

`src/core/calendar` works with days and not with instants, so a date never moves with the time zone. "Today" is the day in Argentina on the server and in the browser, because the first view must be the same in both.

`people.birthday` stores the day and the month with the year 2000. The app never asks for the year of birth. Whoever sees a profile sees its birthday.

An event belongs to whoever created it, and `events.guest_ids` lists the others who take part. A guest sees the event only while they are a friend of its owner. The owner edits and deletes it, and a guest can only leave with `leave_event()`. A trigger on `friendships` takes out of the event whoever stops being a friend of the owner. A guest may not know the other guests, so `participantsOf` counts the ones whose names the database hides.

The photo of an event is in the folder of its owner, and only the people who see the event can see it.

A yearly event stores its first date. `datesFrom` calculates the next one, so nothing has to run each year.

## Invitations

`create_invitation()` returns a random code and stores only its hash, so a copy of the database does not let anyone join. The `create_person` trigger runs for every new account. With a code, it uses it up in the same transaction and makes the new person a friend of whoever invited them. If the code is expired or used, the account is not created. Without a code, the account starts with no friends and sees only its own data.

Someone who already has an account opens the same link and `accept_invitation()` makes the friendship. The link of a friend, or your own, opens the list and does not use up the code.

The check lives in the database because anyone can call the Supabase sign-up endpoint without the app.

## Add a module

1. Write the entity and the repository interface in `domain/`.
2. If the module needs a table, add a migration with its policies and tests, and run `pnpm db:types`.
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
