# Deploy Giftiva

Giftiva runs on Vercel and stores its data in Supabase. Both fit in their free plans.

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

To update an existing app, run only the files that you have not run yet and do it **before** you deploy the new version.

The sixth file makes friends of everyone who already has an account, so nobody loses access to a list.

The third file also creates the private `images` bucket for photos and icons. It accepts JPG and PNG files of up to 1 MB and the app shrinks each photo before the upload. Keep the bucket private because a public one shows every photo to anyone with its address.

## 3. Create the first account

1. Add your user in **Authentication > Users** with an email and a password. Select the option that confirms the email automatically.
2. Replace "Sin nombre" with your name in **Table Editor > people**.

Skip this step if the app already has accounts. The first account is the only one that does not need an invitation, so create it **before** you turn on sign-ups.

## 4. Turn on sign-ups

People join with an invitation link, and the database rejects every account without a valid one. Set these options in the **Authentication** settings:

| Option | Value | Why |
| --- | --- | --- |
| Allow new users to sign up | On | The invitation page creates the account |
| Confirm email | Off | The default Supabase email service only writes to members of the project |
| Minimum password length | 8 | The app asks for the same length |

Replace the two values and run this command to check that a stranger cannot join:

```bash
curl -i -X POST 'https://YOUR-PROJECT.supabase.co/auth/v1/signup' \
  -H 'apikey: YOUR-PUBLISHABLE-KEY' \
  -H 'Content-Type: application/json' \
  -d '{"email":"test@example.com","password":"a-test-password-123"}'
```

The response must be an error such as `invitation_required` and **Authentication > Users** must not show the test account. If the account exists, turn off sign-ups and check that you ran the fourth migration.

To add someone, open the app and select **Invitar**. Each link works for one person and expires after 7 days. A new person is friends only with whoever invited them, so they need a link from each other person they want to see.

## 5. Deploy to Vercel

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
npx vercel deploy --prod
```

## 6. Install it on a phone

Use the main address under **Domains** in the Vercel project. The long address of each deployment can ask for a Vercel account.

- **iPhone:** open the address in Safari, tap **Share** and then **Add to Home Screen**.
- **Android:** open it in Chrome, open the menu and tap **Install app** or **Add to Home screen**.

## Daily visit

Supabase can pause a free project after about a week without use. Vercel runs a small query once a day to lower that risk. If the project pauses anyway, restore it from the Supabase dashboard.

Run the visit by hand after a deploy to test it:

```bash
pnpm dlx vercel@latest schedules invoke keep-awake
```

The visit uses Vercel Schedules and that feature is in beta. If Vercel rejects the deploy because of it, delete `vercel.json` and deploy again. The app works the same without the daily visit.
