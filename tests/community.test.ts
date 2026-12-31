import { describe, expect, it } from "vitest";
import { countDownloads, pick } from "@/lib/community";
import { locales } from "@/lib/i18n";
import { reviews } from "@/lib/reviews";

describe("countDownloads", () => {
  it("soma só os instaladores", () => {
    const names = {
      "Pier_1.0.0_x64-setup.exe": 5,
      "Pier_1.0.0_universal.dmg": 3,
      "Pier_1.0.0_amd64.deb": 2,
      "Pier_1.0.0_amd64.AppImage": 1,
      "latest.json": 900,
      "Pier_1.0.0_x64-setup.exe.sig": 40,
      "Pier_1.0.0_universal.app.tar.gz": 30,
      "Pier-linux-x86_64.AppImage.sha256": 20,
      "install.sh": 10,
    };
    const assets = Object.entries(names).map(([name, download_count]) => ({
      name,
      download_count,
    }));
    expect(countDownloads([{ assets }, { assets: [] }])).toBe(11);
  });
});

describe("pick", () => {
  it("devolve itens diferentes, sem mexer na lista", () => {
    const list = [1, 2, 3, 4, 5, 6, 7, 8];
    const some = pick(list, 5);
    expect(new Set(some).size).toBe(5);
    expect(list).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(pick([1, 2], 6)).toHaveLength(2);
  });
});

describe("reviews", () => {
  it("tem o texto em todos os idiomas", () => {
    for (const review of reviews)
      for (const locale of locales) expect(review.text[locale]).toBeTruthy();
  });
});
