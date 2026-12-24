"use client";

import { RotateCw } from "lucide-react";

import { Button } from "@/shared/ui/actions/button";
import { StatusScreen } from "@/shared/ui/layout/status-screen";

export default function ErrorPage() {
  return (
    <StatusScreen
      title="No se pudo cargar"
      text="Revisá tu conexión y probá de nuevo."
      action={
        <Button size="lg" onClick={() => window.location.reload()}>
          <RotateCw aria-hidden="true" className="size-5" />
          Reintentar
        </Button>
      }
    />
  );
}
