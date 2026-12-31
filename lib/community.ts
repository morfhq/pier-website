import { cacheLife, cacheTag } from "next/cache";
import { githubRepo } from "./site";
import { stargazers } from "./stargazers";

export type Person = { login: string; avatar: string };
export type Community = { downloads: number; stars: number; people: Person[] };

type Release = { assets: { name: string; download_count: number }[] };

/** Só valem quando o GitHub não responde: números de 31/12/2026. */
const fallback = { downloads: 1351, stars: 28 };

export const avatarUrl = (id: number) => `https://avatars.githubusercontent.com/u/${id}?s=96&v=4`;

/**
 * Soma só os instaladores. Fora ficam o latest.json, que cada Pier aberto baixa para procurar
 * atualização, as assinaturas e o pacote que só o atualizador do macOS usa.
 */
export function countDownloads(releases: Release[]) {
  return releases
    .flatMap((release) => release.assets)
    .filter(({ name }) => /\.(exe|dmg|deb|AppImage)$/.test(name))
    .reduce((sum, asset) => sum + asset.download_count, 0);
}

/** Alguns, em ordem aleatória. */
export function pick<T>(items: readonly T[], count: number, random = Math.random) {
  const pool = [...items];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j]!, pool[i]!];
  }
  return pool.slice(0, count);
}

async function github<T>(path: string): Promise<T> {
  // Sem token são 60 requisições por hora por IP, e na Vercel o IP é compartilhado.
  const token = process.env.GITHUB_TOKEN;
  const res = await fetch(`https://api.github.com/repos/${githubRepo}${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });
  if (!res.ok) throw new Error(`GitHub respondeu ${res.status} em ${path}`);
  return res.json() as Promise<T>;
}

async function allPages<T>(path: string) {
  const items: T[] = [];
  for (let page = 1; ; page++) {
    const batch = await github<T[]>(`${path}?per_page=100&page=${page}`);
    items.push(...batch);
    if (batch.length < 100) return items;
  }
}

/** Downloads, estrelas e as fotos de algumas pessoas que deram estrela, sorteadas uma vez por dia. */
export async function getCommunity(): Promise<Community> {
  "use cache";
  cacheTag("release");
  const people = pick(stargazers, 6).map(({ login, id }) => ({ login, avatar: avatarUrl(id) }));
  try {
    const [releases, repo] = await Promise.all([
      allPages<Release>("/releases"),
      github<{ stargazers_count: number }>(""),
    ]);
    cacheLife("days");
    return {
      downloads: countDownloads(releases),
      stars: repo.stargazers_count,
      people,
    };
  } catch {
    cacheLife("minutes");
    return { ...fallback, people };
  }
}
