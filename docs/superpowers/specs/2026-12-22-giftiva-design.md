# Giftiva: diseño

Estado: aprobado el 2026-12-22.

## Para qué

Una app privada donde cada persona guarda los regalos que le gustarían y sus gustos generales, para que los demás sepan qué regalarle. Al principio la usan dos personas.

La intención (acertar con los regalos sin tener que preguntar) es una suposición, no un pedido explícito.

## Qué hace

- **Personas:** una pestaña por persona. Una persona nueva aparece sola cuando se crea su cuenta.
- **Regalos:** nombre obligatorio, link y motivo opcionales. Se pueden agregar, editar y borrar.
- **Fotos:** foto de perfil por persona y una foto opcional por regalo.
- **Inicio:** novedades de los demás, y desde cada una se entra a la lista de esa persona.
- **Invitaciones:** un link por persona, de un solo uso, que vence en 7 días. También se puede crear una cuenta sin invitación, y empieza sin amigos.
- **Precio:** opcional, en pesos.
- **Categorías:** son 20, fijas y las mismas para todos, cada una con su ícono. Un regalo usa una o ninguna. Desde la app no se crean, cambian ni borran.
- **Gustos:** textos cortos que se ven como etiquetas ("Marvel", "Leer"), con ícono opcional. Se pueden agregar, editar y borrar.
- **Íconos:** uno de la librería o una imagen propia, para los gustos.
- **Imágenes:** quedan en un bucket privado. Acepta JPG y PNG de hasta 1 MB. Sube quien tiene sesión, a su nombre. Borra quien subió la imagen o el dueño de la lista.
- **Párrafo:** un texto libre por persona, de hasta 1000 letras, junto a los gustos.
- **Configuración:** color (10 opciones) y patrón (8 opciones) del papel, y talles opcionales.
- **Vistas:** novedades y regalos se ven como tarjetas o como lista. Se cargan de a páginas.
- **Regalos anotados:** cualquiera puede anotar un regalo en la lista de otra persona. El dueño lo ve, con el nombre de quien lo anotó.
- **Destacados:** el dueño de la lista destaca hasta 6 regalos, y todos los ven primero.
- **Papeles:** el dibujo de cada regalo sale de su id, combinando 8 tramas y 10 colores.
- **Fechas:** cada persona puede cargar el día y el mes de su cumpleaños, sin el año. Cualquiera crea eventos, como Navidad o un casamiento, y los ven solo quienes elige. Las más cercanas aparecen en el inicio.
- **Permisos:** cada persona ve lo suyo y lo de sus amigos. Cada regalo lo ven todos los amigos, algunos elegidos o nadie más. Una sorpresa no la ve el dueño de la lista. Cada una edita solo lo suyo, y los regalos que anotó en otras listas.
- **A mi lista:** copia un regalo de otra lista a la propia. No copia el motivo ni quién lo ve, y tampoco el precio si está oculto.
- **Lo regalo yo:** un gifter avisa que va a regalar algo de otra lista, para no repetirlo. El dueño ve que alguien se lo va a regalar, pero no quién. Los demás dejan de ver el precio.
- **Regalos recibidos:** no hay marcas de comprado. El dueño borra lo que ya recibió.

## Qué no hace

- Marcas de compra
- Fotos automáticas desde el link
- Precios
- Notificaciones
- Grupos separados

## Límites

- Todo tiene que entrar en los planes gratis de Vercel y Supabase.
- Fácil de publicar en Vercel.
- En español, pensada primero para el celular.

## Enfoques

- **A. App nueva con la base de una app anterior, simplificada. Elegida.** Se reutilizan el login, la conexión a Supabase y la instalación en el celular. No se copian las capas ni las reglas de lint propias, porque esta app es mucho más chica (reemplazado, ver la nota de abajo).
- **B. Copiar esa app entera y borrar lo que sobra.** Ya está probada, pero arrastra mucha estructura innecesaria.

**Nota del 2026-12-22.** El usuario pidió la estructura en capas. Reemplaza la elección anterior de "no se copian las capas". El detalle está en [architecture.md](../../architecture.md).

## Cómo se construye

- Next (App Router), TypeScript, Tailwind y Supabase.
- Login con email y contraseña. Las cuentas se crean a mano en Supabase.
- Las tablas principales son personas, regalos, gustos, categorías y amistades. Cada regalo y cada gusto tiene un dueño. Las categorías son de todos.
- Los permisos se aplican con row level security en la base, no solo en la pantalla.
- Los links aceptan solo `http` y `https`.
- Una visita automática diaria consulta la base para reducir el riesgo de que Supabase pause el proyecto por falta de uso.
- La clave `service_role` no se usa en la app.

## A criterio de quien construye

- Detalles visuales, textos de error y estados vacíos
- Organización de archivos dentro de cada capa, siempre que sea simple
