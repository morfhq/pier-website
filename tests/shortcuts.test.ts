import { describe, expect, it } from "vitest";
import { osList } from "@/lib/os";
import { shortcutKeys } from "@/lib/shortcuts";

describe("atalhos por sistema", () => {
  it("tem os modificadores de todo sistema", () => {
    expect(Object.keys(shortcutKeys).sort()).toEqual([...osList].sort());
  });

  it("usa os símbolos de Control e Option no Mac e Ctrl e Alt no resto", () => {
    expect(shortcutKeys.mac.keycaps).toBe("⌃ ⌥");
    expect(shortcutKeys.win.keycaps).toBe("Ctrl Alt");
    expect(shortcutKeys.linux.keycaps).toBe("Ctrl Alt");
  });
});
