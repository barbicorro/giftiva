# Giftiva: diseño

Estado: aprobado por Barbara el 2026-12-22.

## Para qué

Una app privada donde cada persona guarda los regalos que le gustarían y sus gustos generales, para que los demás sepan qué regalarle. Al principio la usan dos personas: Barbara y su novio.

La intención (acertar con los regalos sin tener que preguntar) es una lectura de Claude, no algo que Barbara haya dicho.

## Qué hace

- **Personas:** una pestaña por persona. Una persona nueva aparece sola cuando se crea su cuenta.
- **Regalos:** nombre obligatorio, link y motivo opcionales. Se pueden agregar, editar y borrar.
- **Gustos:** textos cortos que se ven como etiquetas ("Marvel", "Leer"). Se pueden agregar y borrar.
- **Párrafo:** un texto libre por persona, de hasta 1000 letras, junto a los gustos.
- **Configuración:** color de la lista (10 opciones) y talles opcionales.
- **Regalos anotados:** cualquiera puede anotar un regalo en la lista de otra persona. El dueño lo ve, con el nombre de quien lo anotó.
- **Papeles:** el dibujo de cada regalo sale de su id, combinando 8 tramas y 10 colores.
- **Permisos:** toda persona con sesión ve todo. Cada una edita solo lo suyo, y los regalos que anotó en otras listas.
- **Regalos recibidos:** no hay marcas de comprado ni reservado. El dueño borra lo que ya recibió.

## Qué no hace

- Reservas o marcas de compra (decisión de Barbara)
- Fotos automáticas desde el link
- Precios
- Notificaciones
- Grupos separados
- Registro abierto

## Límites

- Todo tiene que entrar en los planes gratis de Vercel y Supabase.
- Fácil de publicar en Vercel, como Clozzy.
- En español, pensada primero para el celular.

## Enfoques

- **A. App nueva con la base de Clozzy, simplificada. Elegido por Barbara.** Se reutilizan el login, la conexión a Supabase y la instalación en el celular. No se copian las capas ni las reglas de lint propias, porque esta app es mucho más chica.
- **B. Copiar Clozzy entera y borrar lo que sobra.** Ya está probada, pero arrastra mucha estructura innecesaria.

## Cómo se construye

- Next (App Router), TypeScript, Tailwind y Supabase, igual que Clozzy.
- Login con email y contraseña. Las cuentas se crean a mano en Supabase.
- Tres tablas: personas, regalos y gustos. Cada regalo y cada gusto tiene un dueño.
- Los permisos se aplican con row level security en la base, no solo en la pantalla.
- Los links aceptan solo `http` y `https`.
- Una visita automática diaria consulta la base para reducir el riesgo de que Supabase pause el proyecto por falta de uso.
- La clave `service_role` no se usa en la app.

## A criterio de quien construye

- Detalles visuales, textos de error y estados vacíos
- Organización de archivos, siempre que sea simple
