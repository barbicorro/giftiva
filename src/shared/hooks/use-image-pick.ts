"use client";

import { type ChangeEvent, useEffect, useRef, useState } from "react";

const BUSY = "Esperá a que termine de preparar la imagen.";

export type ImagePick = ReturnType<typeof useImagePick>;

function putFile(input: HTMLInputElement, file: File | null) {
  const transfer = new DataTransfer();
  if (file) transfer.items.add(file);
  input.files = transfer.files;
}

function settle(input: HTMLInputElement, file: File | null) {
  putFile(input, file);
  input.setCustomValidity("");
}

function usePreview() {
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  return [preview, setPreview] as const;
}

/** Achica la imagen elegida y la deja en el input, para que viaje con el form. */
export function useImagePick(resize: (file: File) => Promise<File>) {
  const inputRef = useRef<HTMLInputElement>(null);
  const picked = useRef<File | null>(null);
  const latest = useRef(0);
  const [preview, setPreview] = usePreview();
  const [error, setError] = useState<string | null>(null);

  async function onChange({ target: input }: ChangeEvent<HTMLInputElement>) {
    const file = input.files?.[0];
    // Al cancelar el selector, algunos navegadores vacían el input.
    if (!file) {
      putFile(input, picked.current);
      return;
    }

    const ticket = ++latest.current;
    putFile(input, null);
    // Guardar antes de tiempo perdería la imagen sin avisar.
    input.setCustomValidity(BUSY);
    setError(null);
    try {
      const resized = await resize(file);
      if (ticket !== latest.current) return;
      picked.current = resized;
      settle(input, resized);
      setPreview(URL.createObjectURL(resized));
    } catch (cause) {
      if (ticket !== latest.current) return;
      settle(input, picked.current);
      setError(cause instanceof Error ? cause.message : String(cause));
    }
  }

  function reset() {
    latest.current += 1;
    picked.current = null;
    if (inputRef.current) settle(inputRef.current, null);
    setPreview(null);
    setError(null);
  }

  const open = () => inputRef.current?.click();

  return { inputRef, preview, error, onChange, reset, open };
}
