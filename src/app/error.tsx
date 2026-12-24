"use client";

import { RotateCw } from "lucide-react";

import { Button } from "@/shared/ui/actions/button.component";
import { StatusScreen } from "@/shared/ui/layout/status-screen.component";

export default function ErrorPage() {
  return (
    <StatusScreen
      title="No se pudo cargar"
      text="Revisá tu conexión y probá de nuevo."
      action={
        <Button
          size="lg"
          onClick={() => window.location.reload()}
          icon={RotateCw}
        >
          Reintentar
        </Button>
      }
    />
  );
}
