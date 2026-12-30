// Avisa o IndexNow (Bing, Yandex e outros) das páginas que mudaram no dia mais recente do sitemap.
// Antes, espera o deploy: o sitemap do ar precisa já trazer a data que está em lib/pages.ts.
import { readFileSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";
import { pathToFileURL } from "node:url";

/** Não é segredo: o IndexNow confere se ela está publicada em /<chave>.txt. */
export const indexNowKey = "08ee02c491927df332ebe5a605e8d038";

const site = "https://www.pierdock.dev";

async function main() {
  const dates = readFileSync("lib/pages.ts", "utf8").match(/\b\d{4}-\d{2}-\d{2}\b/g) ?? [];
  const newest = dates.sort().at(-1);
  if (!newest) throw new Error("Nenhuma data em lib/pages.ts");

  const ready = async () => {
    const [sitemap, key] = await Promise.all([
      fetch(`${site}/sitemap.xml`).then((r) => r.text()),
      fetch(`${site}/${indexNowKey}.txt`),
    ]);
    if (!key.ok) return [];
    return [...sitemap.matchAll(/<url>.*?<\/url>/gs)]
      .map(([entry]) => entry)
      .filter((entry) => entry.includes(`<lastmod>${newest}`))
      .map((entry) => entry.match(/<loc>(.*?)<\/loc>/)[1]);
  };

  let urlList = [];
  for (let attempt = 0; attempt < 30 && !urlList.length; attempt++) {
    if (attempt) await sleep(20_000);
    urlList = await ready().catch(() => []);
  }
  if (!urlList.length) throw new Error(`O deploy com a data ${newest} não apareceu em 10 minutos`);

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(site).host,
      key: indexNowKey,
      keyLocation: `${site}/${indexNowKey}.txt`,
      urlList,
    }),
  });
  if (!res.ok) throw new Error(`IndexNow respondeu ${res.status}: ${await res.text()}`);
  console.log(`IndexNow: ${res.status}\n${urlList.join("\n")}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
