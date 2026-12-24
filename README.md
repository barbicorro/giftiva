# Regaloteca

Regaloteca is a private wish list app for a small group of people. Each person saves the gifts and tastes they like, sees the lists of their friends and follows what is new in a feed. People become friends with an invitation link.

It uses Next.js, Tailwind CSS, TanStack Query and Supabase. The interface is in Spanish.

## Features

| Part | What you can do |
| --- | --- |
| Feed | See what your friends added and open their list from there |
| Gifts | Save a photo, price, link, reason and category, then search and filter them. See them as cards or as a list. Feature up to 6 so your friends see them first |
| Visibility | Show each gift to all your friends, to some of them or to nobody |
| Surprises | Save an idea for a friend that they never see and plan it with the friends you choose |
| Claims | Tell the other friends that you will give a gift. The owner of the list sees that someone will give it but not who, and the others stop seeing the price. See all of yours in one page, by person |
| Past gifts | Mark a gift as received or bought. It leaves your ideas and stays in a history that your friends can see for inspiration |
| Copy | Add a gift from the list of a friend to your own list |
| Friends | See the list of a friend, add a gift idea with your name on it or stop being friends |
| Dates | See how many days are left until the birthdays of your friends and the events you take part in. Create an event, such as a wedding or Christmas, add a photo and choose who sees it |
| Profile | Set your photo, name, birthday, sizes, tastes, notes and the color and pattern of your paper |
| Categories | Pick one of 20 fixed categories, such as books, art or video games |
| Invitations | Copy a link that makes you friends with one person, who can have an account or create one. It expires after 7 days |

## Screenshots

![Profile on a computer, with the gifts and what to know about the person](docs/images/profile.png)

![Feed on a computer, with what friends added](docs/images/feed.png)

| Feed | Profile | Edit a gift | Edit your profile |
| --- | --- | --- | --- |
| ![Feed on a phone](docs/images/feed-phone.png) | ![Profile on a phone](docs/images/profile-phone.png) | ![Gift form with the friends who can see the gift](docs/images/gift-form.png) | ![Form to edit your profile, with your paper at the top](docs/images/edit-profile-phone.png) |

On a phone, menus and selects open from the bottom, and the past gifts are next to the ideas:

![Menu of a gift, notice, past gifts, form and categories on a phone](docs/images/lists-phone.png)

In the list of a friend, the button in the middle adds a gift for them, and the arrow at the top goes back:

![List of a friend, form, notice, dates and gifts to give on a phone](docs/images/friend-list-phone.png)

## Before you deploy this version

> [!IMPORTANT]
> The production database needs these fifteen migrations. Run the ones that have not been run yet **before** you deploy, because the new code fails without them.

1. Open **SQL Editor** in the Supabase project and run each pending file once, in this order:
   1. [`20261223120000_fotos_categorias_e_iconos.sql`](supabase/migrations/20261223120000_fotos_categorias_e_iconos.sql)
   2. [`20261223130000_invitaciones_y_novedades.sql`](supabase/migrations/20261223130000_invitaciones_y_novedades.sql)
   3. [`20261223140000_precio.sql`](supabase/migrations/20261223140000_precio.sql)
   4. [`20261224120000_amistades_y_visibilidad.sql`](supabase/migrations/20261224120000_amistades_y_visibilidad.sql)
   5. [`20261224130000_patron_del_papel.sql`](supabase/migrations/20261224130000_patron_del_papel.sql)
   6. [`20261224140000_paginado_de_regalos.sql`](supabase/migrations/20261224140000_paginado_de_regalos.sql)
   7. [`20261225120000_registro_abierto.sql`](supabase/migrations/20261225120000_registro_abierto.sql)
   8. [`20261226120000_cumpleanos_y_eventos.sql`](supabase/migrations/20261226120000_cumpleanos_y_eventos.sql)
   9. [`20261226130000_regalos_destacados.sql`](supabase/migrations/20261226130000_regalos_destacados.sql)
   10. [`20261226140000_lo_regalo_yo.sql`](supabase/migrations/20261226140000_lo_regalo_yo.sql)
   11. [`20261227120000_permisos_mas_finos.sql`](supabase/migrations/20261227120000_permisos_mas_finos.sql)
   12. [`20261228120000_novedades_con_link_y_precio.sql`](supabase/migrations/20261228120000_novedades_con_link_y_precio.sql)
   13. [`20261229120000_novedades_con_quien_regala.sql`](supabase/migrations/20261229120000_novedades_con_quien_regala.sql)
   14. [`20261230120000_regalos_pasados.sql`](supabase/migrations/20261230120000_regalos_pasados.sql)
   15. [`20261231120000_permisos_reforzados.sql`](supabase/migrations/20261231120000_permisos_reforzados.sql)
2. In the **Authentication** settings, turn on sign-ups, turn off **Confirm email** and set the minimum password length to 8. Do this only after the migrations, because before them a new account could see every list.
3. Deploy the app.
4. Delete this section.

The [deployment guide](docs/deployment.md) explains each step.

## Run it locally

You need Node 24 or later, pnpm and a running Docker engine such as Docker Desktop or Colima.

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
| `pnpm db:types` | Writes the types of the local database. Run it after adding a migration |

## Layout

| Path | What it has |
| --- | --- |
| `src/app/` | Routes, pages and the read API |
| `src/modules/` | One module each for auth, users, gifts, events, categories, likes, feed and invitations |
| `src/shared/` | Components, styles and hooks that every module uses |
| `src/core/` | Supabase, TanStack Query, images and validation |
| `supabase/` | Migrations with their tests, local config and test data |
| `video/` | The videos of the app, made with code from recordings of the real screens |

## Docs

- [Architecture](docs/architecture.md)
- [Design system](docs/design-system.md)
- [Deployment](docs/deployment.md)
- [Videos](docs/video.md)
- [Tech debt](docs/technical/TECH_DEBT.md)
