"use client";

export default function ErrorPage() {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-4 px-5">
      <h1 className="font-display text-4xl leading-tight">
        No se pudo cargar la lista
      </h1>
      <p className="text-lg">Revisá tu conexión y probá de nuevo.</p>
      <button className="btn" onClick={() => window.location.reload()}>
        Reintentar
      </button>
    </main>
  );
}
