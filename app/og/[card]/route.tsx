import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { brand } from "@/lib/brand";
import { getDictionary, type Locale } from "@/lib/i18n";
import { allPages, ogCard, pageOs, type PageId } from "@/lib/pages";

const size = { width: 1200, height: 630 };

/** O LogoMark, recortado rente ao desenho. */
function Mark() {
  return (
    <svg width={58} height={41} viewBox="6 15 52 37">
      <rect x="6" y="38" width="52" height="14" rx="7" fill={brand.fg} opacity="0.35" />
      <rect x="12" y="24" width="11" height="11" rx="3.5" fill={brand.fg} />
      <rect x="26.5" y="15" width="11" height="20" rx="3.5" fill={brand.coral} />
      <rect x="41" y="24" width="11" height="11" rx="3.5" fill={brand.fg} />
      <circle cx="32" cy="45" r="2.2" fill={brand.coral} />
    </svg>
  );
}

// Lidos só ao gerar uma imagem que existe: um endereço errado responde 404 sem tocar no disco.
async function loadAssets() {
  const [font, wave] = await Promise.all([
    readFile(join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans/Geist-SemiBold.ttf")),
    readFile(join(process.cwd(), "assets/og/wave.png")),
  ]);
  return { font, wave: `data:image/png;base64,${wave.toString("base64")}` };
}

// Todas as imagens saem prontas do build. Na Vercel, gerá-las sob demanda respondia 500.
export function generateStaticParams() {
  return allPages.map(({ locale, page }) => ({ card: ogCard(locale, page) }));
}

export async function GET(_: Request, { params }: { params: Promise<{ card: string }> }) {
  const { card } = await params;
  const match = allPages.find(({ locale, page }) => ogCard(locale, page) === card);
  if (!match) return new Response("Not found", { status: 404 });
  return new Response(await renderCard(match), { headers: { "content-type": "image/png" } });
}

// O cache é o que deixa a rota estática: ler arquivos fora dele a tornaria dinâmica.
async function renderCard(match: { locale: Locale; page: PageId }) {
  "use cache";
  cacheLife("max");

  const t = getDictionary(match.locale);
  const home = match.page === "home";
  const title = match.page === "home" ? t.hero.titleTop : t.platforms[pageOs[match.page]].title;
  const { font, wave } = await loadAssets();
  const image = new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: brand.ogPage,
        color: brand.fg,
        fontFamily: "Geist",
      }}
    >
      <img
        src={wave}
        width={size.width}
        height={size.height}
        style={{ position: "absolute" }}
        alt=""
      />
      <div
        style={{
          position: "absolute",
          top: 60,
          left: 64,
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 40,
          lineHeight: 1,
          letterSpacing: "-0.04em",
        }}
      >
        <Mark />
        pier
      </div>
      {/* A largura e o corpo mantêm a frase no escuro, sem encostar na onda. */}
      <span
        style={{
          position: "absolute",
          top: 176,
          left: 62,
          maxWidth: home ? 560 : 500,
          fontSize: home ? 100 : 72,
          lineHeight: home ? 1 : 1.04,
          letterSpacing: "-0.055em",
          textWrap: "balance",
        }}
      >
        {title}
      </span>
    </div>,
    { ...size, fonts: [{ name: "Geist", data: font, weight: 600, style: "normal" }] },
  );
  return image.arrayBuffer();
}
