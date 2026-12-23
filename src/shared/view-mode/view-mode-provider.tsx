"use client";

import {
  createContext,
  type ReactNode,
  useContext,
  useMemo,
  useState,
} from "react";

import { VIEW_MODE_COOKIE, type ViewMode } from "./view-mode";

const YEAR_S = 31_536_000;

type ViewModeState = { mode: ViewMode; choose: (mode: ViewMode) => void };

const ViewModeContext = createContext<ViewModeState | null>(null);

function remember(mode: ViewMode) {
  document.cookie = `${VIEW_MODE_COOKIE}=${mode}; path=/; max-age=${YEAR_S}; samesite=lax`;
}

type ViewModeProviderProps = { initial: ViewMode; children: ReactNode };

export function ViewModeProvider(props: ViewModeProviderProps) {
  const [mode, setMode] = useState(props.initial);
  const state = useMemo(() => {
    const choose = (next: ViewMode) => {
      setMode(next);
      remember(next);
    };
    return { mode, choose };
  }, [mode]);

  return <ViewModeContext value={state}>{props.children}</ViewModeContext>;
}

/** Tarjetas o lista. Es la misma elección en toda la app. */
export function useViewMode(): ViewModeState {
  const state = useContext(ViewModeContext);
  if (!state) throw new Error("Falta ViewModeProvider.");
  return state;
}
