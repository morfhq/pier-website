# Site do Pier

Landing page do [Pier](https://github.com/morfhq/pier-dock), a dock para macOS, Windows e Linux. Feita com Next.js 16 (App Router), TypeScript strict e Tailwind CSS v4. Todas as rotas são geradas no build (SSG); só a detecção do sistema operacional acontece no navegador.

## Como rodar

Você precisa do Node.js 20.9 ou mais recente e do pnpm (`corepack enable pnpm`).

```sh
pnpm install
pnpm dev          # http://localhost:3000
```

| Comando          | O que faz                                                       |
| ---------------- | --------------------------------------------------------------- |
| `pnpm dev`       | Servidor de desenvolvimento                                     |
| `pnpm build`     | Build de produção (falha se alguma rota deixar de ser estática) |
| `pnpm start`     | Serve o build de produção                                       |
| `pnpm lint`      | ESLint                                                          |
| `pnpm typecheck` | `tsc --noEmit`                                                  |
| `pnpm test`      | Testes unitários (Vitest)                                       |
| `pnpm format`    | Prettier                                                        |

## Variáveis de ambiente

Copie `.env.example` para `.env.local` e ajuste. Todas são públicas (`NEXT_PUBLIC_*`) e entram no HTML durante o build, então mudar uma delas exige um novo deploy.

| Variável                  | Padrão                                                    | Uso                                                                                                                                                                    |
| ------------------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`    | domínio de produção da Vercel, ou `http://localhost:3000` | URL canônica: `metadataBase`, sitemap, robots e JSON-LD. Na Vercel pode ficar vazia: o site usa o domínio de produção do projeto (`*.vercel.app` ou o domínio próprio) |
| `NEXT_PUBLIC_GITHUB_REPO` | `morfhq/pier-dock`                                        | Repositório no formato `dono/repo`: links do GitHub e URLs de download                                                                                                 |
| `NEXT_PUBLIC_VERSION`     | `0.3.0`                                                   | Só um último recurso: a versão de verdade vem da última release do GitHub e esta vale apenas se ele não responder no build                                             |

Na Vercel, defina as três em **Settings > Environment Variables** para Production (e Preview, se quiser os links certos nos previews).

## Como trocar as URLs de download

Os downloads ficam todos em [`lib/downloads.ts`](lib/downloads.ts). Cada sistema tem rótulo, texto do botão, arquivo, requisitos, alternativas e URL.

As URLs apontam para a tag da versão resolvida por [`getLatestVersion`](lib/release.ts):

```
https://github.com/<NEXT_PUBLIC_GITHUB_REPO>/releases/download/v<versão>/<arquivo>
```

O nome do arquivo já leva a versão, então a URL aponta para a tag e não para `releases/latest/download/`: logo depois de uma release, o cache pode ainda guardar a versão anterior e `/latest/download/<arquivo antigo>` daria 404.

Os nomes dos arquivos seguem o padrão do `tauri-action` no repositório do app (`Pier_<versão>_universal.dmg`, `Pier_<versão>_x64-setup.exe`, `Pier_<versão>_amd64.AppImage` e `Pier_<versão>_amd64.deb`).

> [!IMPORTANT]
> A versão é resolvida no build (o site é estático), então uma release nova só aparece depois de um novo deploy. Quem dispara esse deploy é a workflow `Deploy site` do repositório do app, que chama o **Deploy Hook** da Vercel quando uma release é publicada — por isso, publique a release só depois que todos os instaladores terminarem de subir. Releases em rascunho não contam como _latest_.

O contador de downloads e o de estrelas vêm da API do GitHub ([`lib/community.ts`](lib/community.ts)), renovados uma vez por dia. O de downloads soma só os instaladores. Sem resposta do GitHub, valem os números fixos do arquivo. As fotos são sorteadas todo dia da lista em [`lib/stargazers.ts`](lib/stargazers.ts). Se isso acontecer com frequência, defina `GITHUB_TOKEN` na Vercel (um token sem nenhuma permissão basta). Os comentários ficam em [`lib/reviews.ts`](lib/reviews.ts).

Para mudar um nome de arquivo, edite `buildDownloads()`. Os textos (botões e requisitos) ficam em `downloads` nos dicionários de `lib/i18n/`. Os testes em `tests/downloads.test.ts` conferem se todo sistema tem todos os campos.

## Estrutura

```
app/
  [lang]/
    layout.tsx          layout raiz por idioma: <html lang>, fontes e viewport
    page.tsx            a landing
    windows/ macos/ linux/  página de cada sistema (todas usam components/PlatformPage.tsx)
    code-signing-policy/ privacy/  políticas (usam components/LegalPage.tsx)
  llms.txt/route.ts     resumo do Pier em Markdown para IAs (lib/llms.ts)
  global-not-found.tsx  página 404
  apple-icon.tsx  icon.svg  favicon.ico  manifest.ts  sitemap.ts  robots.ts
  globals.css           tokens do @theme, vidro, temas dos widgets e animações de rolagem
assets/apps/            ícones SVG dos apps da demo
assets/og/              onda em pontos das imagens de compartilhamento
public/og/              imagens de compartilhamento prontas, uma por página e idioma
components/             seções da página; DockDemo/ é a demo interativa
  WidgetsGallery.tsx    galeria de widgets (servidor): lista os tiles e agrupa por categoria
  WidgetsShowcase.tsx   filtros, animações e fileiras do mobile (cliente)
  widgets/              um arquivo por widget da dock, desenhado como na dock (Tile.tsx é o vidro)
lib/
  i18n/                 en.ts (define o tipo Dictionary), pt-BR.ts e index.ts (idiomas, rotas, fill);
                        platforms.*.ts têm os textos das páginas por sistema;
                        legal.*.ts, os das políticas (links em lib/legalLinks.ts)
  os.ts                 detectPlatform(): função pura que recebe UA e client hints
  downloads.ts          dados de download por sistema
  pages.ts              registro das páginas: rotas, sitemap, hreflang e imagens saem daqui
  seo.ts                metadata, hreflang, viewport e JSON-LD
  site.ts               variáveis de ambiente, autores e links
tests/                  Vitest
```

### Idiomas

O inglês é o idioma principal e fica em `/`. O português fica em `/pt-br`. As duas páginas são geradas no build por `app/[lang]` (`/en` e `/pt-br`). No `next.config.ts`, um _rewrite_ serve `/en` na raiz e um _redirect_ leva `/en` de volta para `/`, para não haver duas URLs com o mesmo conteúdo. O seletor EN | PT da navbar é um link comum (`components/Header.tsx`).

Todo texto vem de `lib/i18n/en.ts`, que define o tipo `Dictionary`. O `pt-BR.ts` precisa ter exatamente as mesmas chaves, e o TypeScript e o teste `tests/i18n.test.ts` acusam qualquer diferença. Textos com valores usam `{chave}` e `fill()`.

Para adicionar um idioma:

1. Crie `lib/i18n/<idioma>.ts` com o tipo `Dictionary`.
2. Adicione-o em `locales`, `localePath` e `localeInfo` (`lib/i18n/index.ts`).
3. Inclua o hreflang em `languages` (`lib/seo.ts`) e o prefixo no rewrite de `next.config.ts`.

### SEO e IAs

- **Páginas:** para criar uma, inclua-a em `lib/pages.ts`. Sitemap, hreflang e canonical vêm do registro.
- **Imagens de compartilhamento:** o desenho fica em `lib/ogImage.tsx` e os PNGs em `public/og`. Ao mudar o desenho, um título ou criar uma página, rode `pnpm og` e aumente a versão em `ogImagePath` (`lib/seo.ts`). Um teste falha se os PNGs ficarem desatualizados.
- **Fatos:** requisitos, limites e instruções vêm do [guia do app](https://github.com/morfhq/pier-dock/blob/main/docs/guide.md). Quando ele mudar, atualize `lib/i18n/platforms.*.ts` e `faq` nos dicionários.
- **FAQ:** a seção visível, o `FAQPage` do JSON-LD e o `llms.txt` usam o mesmo texto. Cada resposta deve fazer sentido sozinha, já na primeira frase. `pages` acrescenta links para as páginas de sistema.
- **Datas:** ao mudar o texto de uma página, atualize `lastModified` em `lib/pages.ts`. A data vai para o sitemap e, no push para a `main`, a workflow `IndexNow` espera o deploy e avisa o Bing e outros buscadores (o Google não usa IndexNow). A chave é pública: fica em `scripts/indexnow.mjs` e em `public/<chave>.txt`.
- **Nome:** o produto se chama Pier. "Pier Dock" aparece nos títulos de todas as páginas e no nome do site (`WebSite` do JSON-LD e `og:site_name`) porque é assim que as pessoas procuram. As páginas de sistema dizem "dock for Windows", "Mac" ou "Linux" no título e no H1.
- **Robôs:** todos liberados, inclusive os de treino de IA (`app/robots.ts`).
- **404:** o rewrite de `next.config.ts` manda endereços desconhecidos para `/en/...`, onde nenhuma rota casa. Sem ele, a Vercel respondia 500.
- **Domínio:** `pier-dock.vercel.app` redireciona para `www.pierdock.dev`.

### Client Components

O layout inclui o `Analytics` da Vercel (`@vercel/analytics`), que conta as visitas; ele precisa estar ligado na aba Analytics do projeto. Do nosso código, só estes rodam no navegador: `CommandLine`, `StageAutoSwap`, `OSProvider`, `HeroCta`, `DownloadPanel`, `LogoSpin`, `CopyButton`, `WidgetsShowcase`, `Motion`, `FooterMark` e `DockDemo/*`. A demo da dock fica num chunk separado (`next/dynamic`). O HTML dela já vem pronto do build, com o relógio em `--:--` até a hidratação.

### Animações

As animações ao rolar usam o GSAP com ScrollTrigger (`components/Motion.tsx`). O CSS diz como cada elemento fica fora do lugar (`reveal`, `reveal-step-N`, `reveal-blur`, `row-light`, `word-light`, `rail-fill`, `grid-sweep`, `dock-pop`, `sun-rise` e `logo-rise` em `app/globals.css`, todos em função de `--off`), e o GSAP leva `--off` de 1 a 0 conforme a página rola. Sem JavaScript e com `prefers-reduced-motion`, os elementos ficam no estado final, sem nada escondido. O GSAP é baixado depois da hidratação (`components/gsap.ts`). Dois casos fogem disso: `scroll-drift` recebe `--drift`, de 1 a -1 enquanto cruza a tela, e os painéis de sistema da home recebem `--native` e `--pier` (sem o GSAP, eles trocam no hover).

O mouse acende os pontos do sol (`SunDots`), vira a logo que gira (`LogoSpin`) e, no rodapé, troca o cinza da marca por coral em dither, com um rastro que apaga aos poucos (`FooterMark`). Os contornos da marca ficam em `components/footerMarkPaths.ts`, tirados da Geist Bold.

A galeria de widgets não usa `view()`: a entrada (uma vez, quando a seção aparece) e a reorganização ao filtrar usam a Web Animations API em `WidgetsShowcase.tsx`. Uma animação ligada à rolagem reiniciava quando um filtro devolvia itens do `display: none`.

### Pontos (dither)

O sol atrás das docks e os logos dos sistemas usam o mesmo efeito de pontos da logo do fim da página, mas parado: são os PNGs de `public/dither` (utilitários `dither-sun`, `dither-sun-small` e `dither-light`). Para mudar tamanho ou cor, edite `scripts/dither.mjs` e rode `node scripts/dither.mjs`. A logo que gira é desenhada em WebGL por `components/LogoSpin.tsx`.

### Intro

Ao abrir a página, a dock surge no meio da tela e um "hover" percorre os itens dela, um a um. Quando ele chega no último, o título aparece; então a dock desce até o palco da demo e o resto do hero entra. Três peças:

- **CSS:** as animações `intro-*` em `app/globals.css`. Elas usam só `transform` e `opacity`, então rodam no compositor e ficam fluidas mesmo durante a hidratação. Os tempos ficam em variáveis no `:root` (`--intro-step`, `--intro-sweep`, `--intro-title`, `--intro-reveal`).
- **Ordem:** `introHover(n)` marca os itens da dock que o hover percorre, e `introOrder(n)` dá a posição na cascata do título e do resto do hero (`components/intro.ts`).
- **Medição:** o script inline `components/IntroScript.tsx` mede, antes da primeira pintura, quanto a dock sobe para ficar no meio da tela e quantos itens dela estão visíveis (no celular são menos, então o título chega antes).

Sem JavaScript, a dock só aparece no lugar. Com `prefers-reduced-motion`, nada anima.

O mesmo script desliga a restauração de rolagem do navegador e vai ao topo, então recarregar sempre cai na hero e mostra a intro. Enquanto ela roda, a classe `intro-lock` trava a rolagem do `<html>`. Link com âncora (`#widgets`) é respeitado: não volta ao topo nem trava.

### Incluir um widget na galeria

Cada tile é o widget como na dock (vidro, raio e tamanhos reais), ampliado.

1. Crie o tile em `components/widgets/` com os valores fixos de exemplo. Para widgets que têm forma larga e compacta, exporte as duas.
2. Adicione o nome (tooltip) em `widgets.names` e a descrição em `widgets.tiles` nos dicionários (`lib/i18n/en.ts` e `pt-BR.ts`). A descrição vira texto de verdade, escondido só visualmente, para leitores de tela e buscadores.
3. Registre-o na lista `tiles` de `components/WidgetsGallery.tsx` (`key`, `name`, `label`, `node`).
4. Coloque a `key` em `categories` (filtro) e, se não for da fileira dos compactos, em `rows` (fileiras do mobile: 0 largos, 1 compactos, 2 só ícone).

### Tokens

Cores, sombras e raios ficam no `@theme` de `app/globals.css`. Não use hex nem `rgb()` direto nos componentes. As imagens geradas com `next/og` não leem CSS, então usam as cores espelhadas em `lib/brand.ts`.

## Deploy

1. Importe o repositório na Vercel (framework Next.js, sem configuração extra). O nome do projeto define o endereço: um projeto `pier` fica em `pier.vercel.app`, se estiver livre.
2. Defina `NEXT_PUBLIC_GITHUB_REPO` e `NEXT_PUBLIC_VERSION` em **Settings > Environment Variables**.
3. Faça o deploy.
4. Em **Settings > Git > Deploy Hooks**, crie um hook para a branch `main` e guarde a URL no segredo `VERCEL_DEPLOY_HOOK` do repositório do app. A workflow `Deploy site` chama esse hook quando uma release é publicada, e o site passa a mostrar a versão nova sem deploy manual.

Não precisa definir `NEXT_PUBLIC_SITE_URL`. Sem ela, o build usa o domínio de produção que a Vercel informa (`NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL`). Ao ligar um domínio próprio em **Settings > Domains**, faça um novo deploy para o canonical, o sitemap e as imagens de compartilhamento passarem a usar o domínio novo.
