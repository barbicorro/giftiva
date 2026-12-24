/**
 * Lo que se graba de la app, en orden: cada flujo deja la base como la
 * encuentra el siguiente. `who` es quien tiene el teléfono y `ready` lo que
 * tiene que estar en la pantalla para empezar.
 */
export const FLOWS = {
  agregar: {
    who: "ana",
    path: ({ ana }) => `/personas/${ana.id}`,
    ready: "Una monstera",
    async play(app, { photos }) {
      const { page } = app;
      const sheet = page.locator("dialog[open]");
      app.hold(0.3);
      await app.tap(
        page.getByRole("button", { name: "Agregar", exact: true }).last(),
      );
      await app.type(sheet.locator("input[name=name]"), "Cámara de fotos");
      app.hold(0.1);
      await sheet.locator("input[type=file]").first().setInputFiles({
        name: "camara.jpg",
        mimeType: "image/jpeg",
        buffer: photos.camera,
      });
      await sheet.locator("img").first().waitFor();
      await app.film(0.2);
      await app.type(sheet.locator("input[name=price]"), "140000");
      app.hold(0.15);
      await app.tap(sheet.getByRole("button", { name: "Guardar" }), {
        film: 0.25,
      });
      app.mark("done");
      await app.film(0.45);
      app.hold(1.5);
    },
  },

  regalar: {
    who: "beto",
    path: () => "/",
    ready: "Cámara de fotos",
    async play(app) {
      const { page } = app;
      const post = page
        .locator("article, li")
        .filter({ hasText: "Cámara de fotos" })
        .last();
      app.hold(0.3);
      await app.scroll(330, 0.7);
      app.hold(0.15);
      await app.tap(post.getByRole("button", { name: /Opciones/ }));
      app.hold(0.3);
      await app.tap(
        page
          .getByRole("button", { name: "Lo regalo yo" })
          .filter({ visible: true }),
        { film: 0.25 },
      );
      app.mark("done");
      await app.film(0.45);
      app.hold(1.5);
    },
  },

  secreto: {
    who: "ana",
    path: ({ ana }) => `/personas/${ana.id}`,
    ready: "Una monstera",
    async play(app) {
      app.hold(0.1);
      await app.scroll(620, 0.8);
      app.hold(1.5);
    },
  },

  sobre: {
    who: "beto",
    path: ({ ana }) => `/personas/${ana.id}`,
    ready: "Una monstera",
    async play(app) {
      app.hold(0.2);
      await app.tap(app.page.getByRole("button", { name: "Sobre Ana" }));
      await app.scroll(120, 0.4);
      app.hold(1.5);
    },
  },

  fechas: {
    who: "beto",
    path: () => "/fechas",
    ready: "Casamiento de Caro",
    async play(app) {
      app.hold(0.2);
      await app.scroll(260, 0.7);
      app.hold(1.5);
    },
  },

  sorpresa: {
    who: "caro",
    path: ({ ana }) => `/personas/${ana.id}`,
    ready: "Una monstera",
    async play(app) {
      const { page } = app;
      const sheet = page.locator("dialog[open]");
      await app.tap(
        page.getByRole("button", { name: "Agregar", exact: true }).last(),
      );
      await app.type(sheet.locator("input[name=name]"), "Taller de cerámica");
      const surprise = sheet.getByText("Es una sorpresa");
      await app.scroll(420, 0.5, "dialog[open] .overflow-y-auto");
      app.hold(0.1);
      await app.tap(surprise, { film: 0.3 });
      app.hold(1.5);
    },
  },
};
