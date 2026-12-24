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
      {shown && <Toast key={shown.id} notice={shown.notice} onDone={hide} />}
    </ToastContext>
  );
}

export function useToast(): ShowToast {
  const show = useContext(ToastContext);
  if (!show) throw new Error("Falta ToastProvider.");
  return show;
}
