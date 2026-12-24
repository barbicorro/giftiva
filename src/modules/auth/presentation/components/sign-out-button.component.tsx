"use client";

import { useQueryClient } from "@tanstack/react-query";
import { LogOut } from "lucide-react";

import { MenuAction } from "@/shared/ui/overlays/menu-item.component";

import { signOutAction } from "../actions/auth.actions";

export function SignOutButton() {
  const client = useQueryClient();

  async function handleSignOut() {
    // Antes de salir: la redirección corta lo que venga después, y la próxima
    // persona no tiene que ver datos guardados de esta.
    client.clear();
    await signOutAction();
  }

  return (
    <form action={handleSignOut}>
      <MenuAction type="submit" icon={LogOut}>
        Cerrar sesión
      </MenuAction>
    </form>
  );
}
