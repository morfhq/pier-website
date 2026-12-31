import { avatarUrl } from "./community";
import type { Locale } from "./i18n";

export type Review = { login: string; avatar: string; text: Record<Locale, string> };

/**
 * Comentários de quem usa o Pier, do LinkedIn ou aprovados pela própria pessoa. O português é o original com
 * pequenas edições, sem mudar o que a pessoa disse; o inglês é tradução.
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
      "pt-br": "Uso a dock desde o começo e ela é muito boa. A facilidade é absurda!",
      en: "I've been using the dock since the beginning and it's really good. It's ridiculously easy!",
    },
  },
  {
    login: "gxbrielaoliveir4",
    avatar: avatarUrl(113140018),
    text: {
      "pt-br":
        "Uso o Pier no dia a dia e gosto de ter meus apps e widgets no mesmo lugar. É simples de configurar e ficou bonito na minha tela.",
      en: "I use Pier every day and I like having my apps and widgets in one place. It's simple to set up and looks great on my screen.",
    },
  },
];
