"use client";

import { useQueryClient } from "@tanstack/react-query";
import { LogOut } from "lucide-react";

import { signOutAction } from "../actions/auth.actions";

export function SignOutButton({ className }: { className: string }) {
  const client = useQueryClient();

  async function handleSignOut() {
    // Antes de salir: la redirección corta lo que venga después, y la próxima
    // persona no tiene que ver datos guardados de esta.
    client.clear();
    await signOutAction();
  }

  return (
    <form action={handleSignOut}>
      <button type="submit" className={className}>
        <LogOut aria-hidden="true" className="size-5" />
        Cerrar sesión
      </button>
    </form>
  );
}
