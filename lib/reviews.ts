import { avatarUrl } from "./community";
import type { Locale } from "./i18n";

export type Review = { login: string; avatar: string; text: Record<Locale, string> };

/**
 * Comentários de quem usa o Pier, deixados no LinkedIn. O português é o original, só sem o nome de
 * quem recebeu o comentário e com a pontuação ajustada; o inglês é tradução.
 */
export const reviews: Review[] = [
  {
    login: "luisduarte04",
    avatar: avatarUrl(162480913),
    text: {
      "pt-br": "Ótimo projeto. Já estou usando e recomendo!",
      en: "Great project. I'm already using it, and I recommend it!",
    },
  },
  {
    login: "LuanMarinoDev",
    avatar: avatarUrl(133615509),
    text: {
      "pt-br": "Monstro demais! Tô usando a dock desde o começo e é muito bom, facilidade absurda!",
      en: "Awesome! I've been using the dock since the beginning and it's really good, ridiculously easy!",
    },
  },
];
