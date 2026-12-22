# Giftiva

Giftiva is a private wish list app for a small group of people. Each person saves the gifts and tastes they like, sees everyone else's list and follows what is new in a feed. New people join with an invitation link.

It uses Next.js, Tailwind CSS, TanStack Query and Supabase. The interface is in Spanish.

## Features

| Part | What you can do |
| --- | --- |
| Feed | See what your friends added and open their list from there |
| Gifts | Save a photo, price, link, reason and category, then search and filter them |
| Lists of other people | Add a gift idea to someone else's list, with your name on it |
| Profile | Set your photo, name, color, sizes, tastes and notes |
| Categories | Use the ones everyone shares and edit the ones you created |
| Invitations | Copy a link that works for one person and expires after 7 days |

## Screenshots

![Profile on a computer, with the gifts and what to know about the person](docs/images/profile.png)

![Feed on a computer, with what friends added](docs/images/feed.png)

| Feed | Profile | Edit a gift |
| --- | --- | --- |
| ![Feed on a phone](docs/images/feed-phone.png) | ![Profile on a phone](docs/images/profile-phone.png) | ![Gift form with the category list open](docs/images/gift-form.png) |

## Before you deploy this version

> [!IMPORTANT]
> The production database needs three migrations that have **not** been run yet. Run them before you deploy, because the new code fails without them.

1. Open **SQL Editor** in the Supabase project and run each file once, in this order:
   1. [`20261223120000_fotos_categorias_e_iconos.sql`](supabase/migrations/20261223120000_fotos_categorias_e_iconos.sql)
   2. [`20261223130000_invitaciones_y_novedades.sql`](supabase/migrations/20261223130000_invitaciones_y_novedades.sql)
   3. [`20261223140000_precio_y_autor_de_categorias.sql`](supabase/migrations/20261223140000_precio_y_autor_de_categorias.sql)
2. In the **Authentication** settings, turn on sign-ups, turn off **Confirm email** and set the minimum password length to 8. Do this only after the migrations, because before them anyone could create an account.
3. Deploy the app.
4. Delete this section.

The [deployment guide](docs/deployment.md) explains each step and how to check that a stranger cannot join.

## Run it locally

You need Node 24 or later, pnpm, the Supabase CLI and a running Docker engine such as Docker Desktop or Colima.

1. Install the packages and start Supabase. It creates the tables and adds two test users.

   ```bash
   pnpm install
   pnpm db:start
   ```

2. Create `.env.local` with the publishable key that the previous command prints.

   ```bash
   NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ```

3. Start the app and open <http://localhost:3000>. The test users and their password are at the top of [`supabase/seed.sql`](supabase/seed.sql).

   ```bash
   pnpm dev
   ```

If the Supabase CLI cannot find Colima, set `DOCKER_HOST` to the socket that `colima status` shows.

## Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | Starts the app |
| `pnpm check` | Checks types, lint, format and tests |
| `pnpm format` | Formats the code |
| `pnpm audit` | Looks for known vulnerabilities in the packages |
| `pnpm db:start` | Starts the local Supabase |
| `pnpm db:stop` | Stops it and keeps the data |

## Layout

| Path | What it has |
| --- | --- |
| `src/app/` | Routes, pages and the read API |
| `src/modules/` | One module each for auth, users, gifts, categories, likes, feed and invitations |
| `src/shared/` | Components, styles and hooks that every module uses |
| `src/core/` | Supabase access, images, icons and form parsing |
| `supabase/` | Migrations with their tests, local config and test data |

## Docs

- [Architecture](docs/architecture.md)
- [Design system](docs/design-system.md)
- [Deployment](docs/deployment.md)
