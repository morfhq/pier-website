import type { OS } from "./os";

type ShortcutKeys = {
  /** Os modificadores como aparecem na tecla. */
  keycaps: string;
};

// No Mac o atalho da dock é Control+Option+N, escrito com os símbolos do sistema; no Windows e
// no Linux, Ctrl+Alt+N.
export const shortcutKeys: Record<OS, ShortcutKeys> = {
  mac: { keycaps: "⌃ ⌥" },
  win: { keycaps: "Ctrl Alt" },
  linux: { keycaps: "Ctrl Alt" },
};
