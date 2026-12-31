import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchLatestVersion, versionFromTagUrl } from "@/lib/release";

describe("versionFromTagUrl", () => {
  it("tira a versão da URL da tag, sem o v", () => {
    expect(versionFromTagUrl("https://github.com/acme/pier/releases/tag/v0.4.0")).toBe("0.4.0");
    expect(versionFromTagUrl("https://github.com/acme/pier/releases/tag/1.2.3-beta.1")).toBe(
      "1.2.3-beta.1",
    );
  });

  it("devolve null quando não há redirect para uma tag", () => {
    expect(versionFromTagUrl(null)).toBeNull();
    expect(versionFromTagUrl("https://github.com/acme/pier/releases")).toBeNull();
  });
});

describe("fetchLatestVersion", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("segue os redirects até a tag, mesmo depois de o repositório mudar de dono", async () => {
    const fetch = vi.fn(async (_url: string, init?: RequestInit) => {
      expect(init?.redirect ?? "follow").toBe("follow");
      return { url: "https://github.com/new/pier/releases/tag/v0.32.0" };
    });
    vi.stubGlobal("fetch", fetch);
    expect(await fetchLatestVersion("old/pier")).toBe("0.32.0");
  });

  it("devolve null quando não chega a uma tag", async () => {
    vi.stubGlobal("fetch", async () => ({ url: "https://github.com/new/pier/releases" }));
    expect(await fetchLatestVersion("old/pier")).toBeNull();
  });
});
