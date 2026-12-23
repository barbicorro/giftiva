export default function Loading() {
  return (
    <output
      aria-label="Cargando"
      className="page-width page-height grid gap-section motion-safe:animate-pulse lg:grid-cols-[1fr_20rem]"
    >
      <div className="h-96 rounded-panel bg-paper-soft" />
      <div className="h-60 rounded-panel bg-paper-soft" />
    </output>
  );
}
