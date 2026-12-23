"use client";

import { Check } from "lucide-react";
import { type ReactNode, useEffect, useRef } from "react";

const VISIBLE_MS = 5000;

type ToastProps = { onDone: () => void; children: ReactNode };

/** Confirma algo cuyo resultado no está en pantalla. Se va solo. */
export function Toast({ onDone, children }: ToastProps) {
  const latestDone = useRef(onDone);

  useEffect(() => {
    latestDone.current = onDone;
  });

  useEffect(() => {
    const timer = setTimeout(() => latestDone.current(), VISIBLE_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-30 flex justify-center px-5 md:bottom-6">
      <output className="pointer-events-auto flex min-h-12 items-center gap-2.5 rounded-card bg-ink px-4 font-semibold text-white shadow-xl">
        <Check aria-hidden="true" className="size-5 flex-none" />
        {children}
      </output>
    </div>
  );
}
