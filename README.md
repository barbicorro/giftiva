# Giftiva

Una app privada para guardar los regalos que nos gustarían y nuestros gustos, y ver los de los demás.

Next, Tailwind y Supabase, publicada en Vercel. Todo entra en los planes gratis.

## Publicarla por primera vez

### 1. Crear el proyecto en Supabase

Entrá a [supabase.com/dashboard](https://supabase.com/dashboard) y creá un proyecto **nuevo**. No uses el de Clozzy. El plan gratis permite 2 proyectos activos.

### 2. Crear las tablas

Abrí **SQL Editor** y ejecutá estos dos archivos de `supabase/migrations/`, en este orden y una sola vez cada uno:

1. `20261222120000_init.sql`
2. `20261222170000_perfil_y_anotados.sql`

Si ya tenías la app funcionando, ejecutá solo el segundo, y hacelo **antes** de publicar la versión nueva.

### 3. Apagar el registro público

En la configuración de **Authentication**, desactivá la opción que permite que se registren usuarios nuevos.

**Este paso es obligatorio.** Si queda activa, un extraño podría crear una cuenta y leer las listas.

Para comprobarlo, reemplazá los dos valores y ejecutá:

```bash
curl -i -X POST 'https://TU-PROYECTO.supabase.co/auth/v1/signup' \
  -H 'apikey: TU-CLAVE-PUBLICA' \
  -H 'Content-Type: application/json' \
  -d '{"email":"prueba@example.com","password":"una-clave-de-prueba-123"}'
```

Está bien si la respuesta dice `signup_disabled`. Si dice otra cosa, revisá la opción y fijate en **Authentication > Users** que no haya quedado una cuenta de prueba.

### 4. Crear las cuentas

1. En **Authentication > Users**, agregá un usuario por persona, con email y contraseña. Marcá la opción de confirmar el email automáticamente.
2. En **Table Editor > people**, cambiá "Sin nombre" por el nombre de cada persona.

Para sumar a alguien más adelante, repetí este paso.

### 5. Publicar en Vercel

La app necesita dos variables. Los valores están en la configuración del proyecto de Supabase, en la parte de API:

| Variable | Valor |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | La dirección del proyecto |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | La clave pública (`sb_publishable_...`) |

No uses nunca la clave secreta ni `service_role`.

```bash
npx vercel link
npx vercel env add NEXT_PUBLIC_SUPABASE_URL production
npx vercel env add NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY production
npx vercel deploy --prod
```

### 6. Instalarla en el celular

Usá la dirección principal, la que aparece en **Domains** dentro del proyecto de Vercel. Las direcciones largas de cada publicación pueden pedir una cuenta de Vercel.

- **iPhone:** abrí la dirección en Safari, tocá **Compartir** y después **Agregar a inicio**.
- **Android:** abrila en Chrome, entrá al menú y tocá **Instalar app** o **Agregar a pantalla principal**.

## La visita diaria

Supabase puede pausar un proyecto gratis si pasa cerca de una semana sin uso. Una vez por día, Vercel hace una consulta mínima a la base para reducir ese riesgo. No es una garantía: si el proyecto se pausa igual, se reactiva desde el panel de Supabase.

Para probarla después de publicar:

```bash
npx vercel@latest schedules invoke keep-awake
```

Usa Vercel Schedules, que está en beta. Si Vercel rechaza la publicación por eso, borrá `vercel.json` y volvé a publicar: la app funciona igual, sin la visita diaria.

## Usarla en la computadora

Creá un archivo `.env.local` con las dos variables de arriba y ejecutá:

```bash
npm install
npm run dev     # http://localhost:3000
npm run check   # revisa tipos, estilo y pruebas
```

## Dónde está cada cosa

| Lugar | Qué tiene |
|---|---|
| `src/app/` | Pantallas y acciones |
| `src/components/` | Listas y formularios |
| `src/lib/` | Validación, datos y conexión |
| `supabase/migrations/` | Tablas y permisos, con sus pruebas |
| `docs/` | Diseño y plan |
