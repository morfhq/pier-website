import { cacheLife, cacheTag } from "next/cache";
import { fallbackVersion, githubRepo } from "./site";

/** `https://github.com/o/r/releases/tag/v0.4.0` → `0.4.0`. */
export function versionFromTagUrl(url: string | null) {
  const tag = url?.match(/\/releases\/tag\/([^/?#]+)$/)?.[1];
  return tag ? decodeURIComponent(tag).replace(/^v/, "") : null;
}

/**
 * Lê o endereço em que /releases/latest termina, em vez da API REST, que sem token limita a 60
 * requisições por hora por IP (e na Vercel o IP é compartilhado). Segue todos os redirects: quando
 * o repositório muda de dono ou de nome, o primeiro leva só ao endereço novo, ainda sem a versão.
 */
export async function fetchLatestVersion(repo: string) {
  const res = await fetch(`https://github.com/${repo}/releases/latest`, { method: "HEAD" });
  return versionFromTagUrl(res.url);
}

/** Versão da última release publicada no GitHub. */
export async function getLatestVersion() {
  "use cache";
  cacheTag("release");
  try {
    const latest = await fetchLatestVersion(githubRepo);
    if (latest) {
      cacheLife("hours");
      return latest;
    }
  } catch {}
  // Falhou: usa a versão do env, mas tenta de novo logo em vez de segurar o valor por uma hora.
  cacheLife("minutes");
  return fallbackVersion;
}
