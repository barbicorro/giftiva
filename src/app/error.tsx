"use client";

import { Button } from "@/shared/ui/button";
import { StatusScreen } from "@/shared/ui/status-screen";

export default function ErrorPage() {
  return (
    <StatusScreen
      title="No se pudo cargar"
      text="Revisá tu conexión y probá de nuevo."
      action={
        <Button size="lg" onClick={() => window.location.reload()}>
          Reintentar
        </Button>
      }
    />
  );
}
