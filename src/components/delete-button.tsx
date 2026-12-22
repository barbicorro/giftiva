"use client";

import { useEffect, useState } from "react";

/** Borra con el segundo toque. Si no llega en 4 segundos, vuelve a empezar. */
export function DeleteButton({
  item,
  label,
  confirmLabel = "¿Seguro?",
  className,
  disabled,
  onDelete,
}: {
  item: string;
  label: string;
  confirmLabel?: string;
  className?: string;
  disabled: boolean;
  onDelete: () => void;
}) {
  const [confirming, setConfirming] = useState(false);

  // Con `onBlur` no alcanza: en el iPhone, tocar un botón puede no darle foco.
  useEffect(() => {
    if (!confirming) return;
    const timer = setTimeout(() => setConfirming(false), 4000);
    return () => clearTimeout(timer);
  }, [confirming]);

  function handleClick() {
    if (confirming) onDelete();
    setConfirming(!confirming);
  }

  return (
    <button
      type="button"
      className={className}
      aria-label={confirming ? `¿Seguro? Borrar ${item}` : `Borrar ${item}`}
      onClick={handleClick}
      onBlur={() => setConfirming(false)}
      disabled={disabled}
    >
      {confirming ? confirmLabel : label}
    </button>
  );
}
