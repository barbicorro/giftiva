"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

import { HOME_PATH } from "@/modules/auth/auth.routes";
import { IconButton } from "@/shared/ui/actions/icon-button.component";

/** En el celular: la app instalada en un iPhone no tiene otro botón para volver. */
export function BackButton() {
  const router = useRouter();

  function handleBack() {
    // Con un link directo no hay a dónde volver.
    if (window.history.length > 1) router.back();
    else router.replace(HOME_PATH);
  }

  return (
    <IconButton
      label="Volver"
      icon={ChevronLeft}
      onClick={handleBack}
      className="-mr-3 -ml-3 not-disabled:hover:text-white focus-visible:outline-white md:hidden"
    />
  );
}
