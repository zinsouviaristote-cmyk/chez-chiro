"use client";

import { useSyncExternalStore } from "react";

// What /menu has open (the chooser of one dish, the order panel) and a
// counter of additions, so the bar's count pops once per addition. Shared
// by the rows, the signature cards, the bar and the two dialogs.
type UI = Readonly<{ chooser: string | null; panel: boolean; added: number }>;

let state: UI = { chooser: null, panel: false, added: 0 };
const listeners = new Set<() => void>();
const set = (patch: Partial<UI>) => {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
};

export const openChooser = (id: string) => set({ chooser: id });
export const closeChooser = () => set({ chooser: null });
export const openPanel = () => set({ panel: true, chooser: null });
export const closePanel = () => set({ panel: false });
export const noteAdded = () => set({ added: state.added + 1 });

const SERVER: UI = { chooser: null, panel: false, added: 0 };
export function useMenuUI() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => {
        listeners.delete(l);
      };
    },
    () => state,
    () => SERVER,
  );
}
