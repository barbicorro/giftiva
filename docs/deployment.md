# Deploy Regaloteca

Regaloteca runs on Vercel and stores its data in Supabase. Both fit in their free plans.

## 1. Create the Supabase project

Create a **new** project in the [Supabase dashboard](https://supabase.com/dashboard) and do not reuse one from another app. The free plan allows two active projects.

## 2. Create the tables

Open **SQL Editor** and run each file from `supabase/migrations/` once, in this order:

1. `20261222120000_init.sql`
2. `20261222170000_perfil_y_anotados.sql`
3. `20261223120000_fotos_categorias_e_iconos.sql`
4. `20261223130000_invitaciones_y_novedades.sql`
5. `20261223140000_precio.sql`
6. `20261224120000_amistades_y_visibilidad.sql`
7. `20261224130000_patron_del_papel.sql`
8. `20261224140000_paginado_de_regalos.sql`
9. `20261225120000_registro_abierto.sql`
10. `20261226120000_cumpleanos_y_eventos.sql`
11. `20261226130000_regalos_destacados.sql`
12. `20261226140000_lo_regalo_yo.sql`
13. `20261227120000_permisos_mas_finos.sql`
14. `20261228120000_novedades_con_link_y_precio.sql`
15. `20261229120000_novedades_con_quien_regala.sql`
16. `20261230120000_regalos_pasados.sql`
17. `20261231120000_permisos_reforzados.sql`

To update an existing app, run only the files that you have not run yet and do it **before** you deploy the new version.

The sixth file makes friends of everyone who already has an account, so nobody loses access to a list.

The third file also creates the private `images` bucket for photos and icons. It accepts JPG and PNG files of up to 1 MB and the app shrinks each photo before the upload. Keep the bucket private because a public one shows every photo to anyone with its address.

## 3. Turn on sign-ups

Run all the migrations first, because they decide what a new account can see. Then set these options in the **Authentication** settings:

| Option | Value | Why |
| --- | --- | --- |
| Allow new users to sign up | On | `/registro` and the invitation page create accounts |
| Confirm email | Off | The default Supabase email service only writes to members of the project |
| Minimum password length | 8 | The app asks for the same length |

If **Confirm email** stays on, a sign-up fails with "Se crearon muchas cuentas seguidas" or "Regaloteca no está aceptando cuentas nuevas", because Supabase cannot send that email or only sends a few per hour. The logs of the deployment have the exact code.

Anyone with the address of the app can create an account. A new account has no friends, so it sees only its own list. Nobody checks that the email belongs to the person, and Supabase limits how many accounts can be created in a short time.

If you get fake accounts, turn on **Confirm email** with your own email service. Supabase also supports a CAPTCHA, but the app does not send its token yet.

To add a friend, open the app and select **Invitar**. Each link works for one person and expires after 7 days. It creates an account that is already your friend, or adds you as a friend of someone who has one.

## 4. Deploy to Vercel

The app needs two variables. Their values are in the API settings of the Supabase project.

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Project address |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Public key that starts with `sb_publishable_` |

Never use the secret key or `service_role` because they skip every permission check.

```bash
pnpm dlx vercel link
pnpm dlx vercel env add NEXT_PUBLIC_SUPABASE_URL production
pnpm dlx vercel env add NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY production
pnpm dlx vercel deploy --prod
```

After the first deploy, only a push to `main` deploys the app. `vercel.json` turns off the previews of the other branches.

### Protect `main`

A push to `main` goes straight to the people who use the app, so only code that passed the checks should get there. `.github/workflows/check.yml` runs them in every pull request that is not a draft, and GitHub never merges a draft. For the others, GitHub does not block the merge until an admin of the repository turns it on:

1. Open **Settings**, then **Rules** and **Rulesets**, and create a branch ruleset for the default branch with its enforcement on **Active**.
2. Turn on **Require a pull request before merging** with 0 approvals.
3. Turn on **Require status checks to pass** and add `Types, lint, format, tests and build`.

## 5. Install it on a phone

Use the main address under **Domains** in the Vercel project. The long address of each deployment can ask for a Vercel account.

- **iPhone:** open the address in Safari, tap **Share** and then **Add to Home Screen**.
- **Android:** open it in Chrome, open the menu and tap **Install app** or **Add to Home screen**.

Hold the icon on Android to open the shortcuts to add a gift, the gifts you will give and the dates.

## Daily visit

Supabase can pause a free project after about a week without use. Vercel runs a small query once a day to lower that risk. If the project pauses anyway, restore it from the Supabase dashboard.

Run the visit by hand after a deploy to test it:

```bash
pnpm dlx vercel@latest schedules invoke keep-awake
```

The visit uses Vercel Schedules and that feature is in beta. If Vercel rejects the deploy because of it, delete `functions` and `schedules` from `vercel.json` and deploy again. The app works the same without the daily visit.
