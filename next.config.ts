import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // Fotos do GitHub passam pelo nosso servidor: o navegador de quem visita não fala com o GitHub.
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "avatars.githubusercontent.com", pathname: "/u/**" },
    ],
  },
  // Libera o dev server para outros aparelhos da rede local (celular, outro PC); sem isso o
  // Next bloqueia o JS de dev e a página não hidrata.
  allowedDevOrigins: ["192.168.*.*"],
  // O inglês é o idioma principal e mora na raiz; /en existe só como rota interna.
  // Um endereço desconhecido também vai para /en/..., onde nenhuma rota casa e a resposta é um 404
  // estático. Sem isso ele cairia em app/[lang] com um idioma inválido, e a Vercel respondia 500.
  async rewrites() {
    return [
      { source: "/", destination: "/en" },
      { source: "/:path((?!(?:en|pt-br|_next)(?:/|$)).+)", destination: "/en/:path" },
    ];
  },
  async redirects() {
    return [
      // O domínio antigo da Vercel serve o mesmo site: manda tudo para o oficial.
      {
        source: "/:path*",
        has: [{ type: "host", value: "pier-dock.vercel.app" }],
        destination: "https://www.pierdock.dev/:path*",
        permanent: true,
      },
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
    ];
  },
  experimental: {
    // app/global-not-found.tsx: a única forma de ter 404 próprio quando o layout raiz é app/[lang].
    globalNotFound: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
