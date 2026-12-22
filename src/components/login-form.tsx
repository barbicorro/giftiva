"use client";

import { useActionState, useState } from "react";

import { signIn } from "@/app/login/actions";

import { FormError } from "./form-error";

export function LoginForm() {
  const [error, action, pending] = useActionState(signIn, null);
  // Controlado para que el email no se borre si la contraseña está mal.
  const [email, setEmail] = useState("");

  return (
    <form action={action} className="flex flex-col gap-4">
      <label className="field">
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>
      <label className="field">
        Contraseña
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
      </label>
      <FormError message={error} />
      <button className="btn mt-1.5" disabled={pending}>
        {pending ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
