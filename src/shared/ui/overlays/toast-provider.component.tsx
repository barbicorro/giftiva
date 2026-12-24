"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useState,
} from "react";

import { type Notice, Toast } from "./toast.component";

type ShowToast = (notice: Notice) => void;

const ToastContext = createContext<ShowToast | null>(null);

/** Vive afuera de las páginas, así un aviso sigue aunque se cambie de pantalla. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [shown, setShown] = useState<{ id: number; notice: Notice }>();
  // Con otro id es un aviso nuevo, y vuelve a contar el tiempo.
  const show = useCallback<ShowToast>(
    (notice) => setShown((last) => ({ id: (last?.id ?? 0) + 1, notice })),
    [],
  );
  const hide = useCallback(() => setShown(undefined), []);

  return (
    <ToastContext value={show}>
      {children}
      {/* Está siempre: un lector de pantalla solo lee lo que cambia adentro. */}
      <output className="pointer-events-none fixed inset-x-0 bottom-[calc(--spacing(27)+var(--gesture-bar))] z-30 flex justify-center px-5 md:bottom-6">
        {shown && <Toast key={shown.id} notice={shown.notice} onDone={hide} />}
      </output>
    </ToastContext>
  );
}

export function useToast(): ShowToast {
  const show = useContext(ToastContext);
  if (!show) throw new Error("Falta ToastProvider.");
  return show;
}
