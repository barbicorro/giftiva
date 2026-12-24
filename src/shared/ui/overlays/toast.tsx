"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

const VISIBLE_MS = 5000;

export type Notice = {
  text: string;
  /** A dónde ir a ver lo que se hizo. */
  link?: { href: string; label: string };
};

type ToastProps = { notice: Notice; onDone: () => void };

/** Confirma que algo salió bien. Se va solo. Se muestra con `useToast`. */
export function Toast({ notice: { text, link }, onDone }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onDone, VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(--spacing(27)+var(--gesture-bar))] z-30 flex justify-center px-5 md:bottom-6">
      <output className="pointer-events-auto flex min-h-12 items-center gap-2.5 rounded-card bg-ink px-4 font-semibold text-white shadow-xl transition duration-300 ease-screen motion-safe:starting:translate-y-4 starting:opacity-0">
        <Check aria-hidden="true" className="size-5 flex-none" />
        {text}
        {link && (
          <Link href={link.href} onClick={onDone} className="underline">
            {link.label}
          </Link>
        )}
      </output>
    </div>
  );
}
