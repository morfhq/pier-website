// @vitest-environment node
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { renderOgImage } from "@/lib/ogImage";
import { ogCard, productPages } from "@/lib/pages";

const update = Boolean(process.env.UPDATE_OG);

// Com UPDATE_OG (`pnpm og`) grava as imagens; sem, confere se as do repositório estão em dia.
describe("imagens de compartilhamento em public/og", () => {
  for (const target of productPages) {
    const card = ogCard(target.locale, target.page);
    it(
      card,
      async () => {
        const file = `public/og/${card}`;
        const png = await renderOgImage(target);
        if (update) {
          mkdirSync("public/og", { recursive: true });
          writeFileSync(file, png);
        }
        expect(existsSync(file) && png.equals(readFileSync(file)), "rode `pnpm og`").toBe(true);
      },
      20_000,
    );
  }
});
