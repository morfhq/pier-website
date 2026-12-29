// Gera as imagens em dither de public/dither. Rode com `node scripts/dither.mjs` depois de mudar
// alguma medida ou cor aqui; os PNGs ficam no repositório, então o build não depende disto.
import { mkdirSync, writeFileSync } from "node:fs";
import { crc32, deflateSync } from "node:zlib";

const out = new URL("../public/dither/", import.meta.url);

/** Lado de cada ponto em px de CSS, o mesmo de LogoSpin. */
const DOT = 2;

/** Limiar de Bayer 8x8, de 0 a 1: decide se o ponto acende para uma dada intensidade. */
function bayer(x, y) {
  let value = 0;
  for (let bit = 0; bit < 3; bit++) {
    const bx = (x >> bit) & 1;
    const by = (y >> bit) & 1;
    value = value * 4 + ((bx ^ by) * 2 + by);
  }
  return (value + 0.5) / 64;
}

const smoothstep = (a, b, v) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function chunk(type, data) {
  const body = Buffer.concat([Buffer.from(type), data]);
  const size = Buffer.alloc(4);
  const crc = Buffer.alloc(4);
  size.writeUInt32BE(data.length);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([size, body, crc]);
}

/** PNG de 2 bits por pixel: `pixel(x, y)` devolve o índice (0 a 3) em `palette`, de [r, g, b, a]. */
function png(name, width, height, palette, pixel) {
  const stride = Math.ceil(width / 4) + 1;
  const rows = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      rows[y * stride + 1 + (x >> 2)] |= pixel(x, y) << (6 - (x & 3) * 2);
    }
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header.set([2, 3, 0, 0, 0], 8);
  const file = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", header),
    chunk("PLTE", Buffer.from(palette.flatMap((c) => c.slice(0, 3)))),
    chunk("tRNS", Buffer.from(palette.map((c) => c[3]))),
    chunk("IDAT", deflateSync(rows, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
  writeFileSync(new URL(name, out), file);
  console.log(name, `${width}x${height}`, `${(file.length / 1024).toFixed(1)} kB`);
}

const sunPalette = [
  [0, 0, 0, 0],
  [150, 44, 50, 255],
  [255, 99, 99, 255],
  [255, 178, 168, 255],
];

/** Meio sol encostado na base: largura e altura em px de CSS. Um pixel do PNG por ponto. */
function sun(name, cssWidth, cssHeight) {
  const width = cssWidth / DOT;
  const height = cssHeight / DOT;
  // O centro fica abaixo da base, como o sol no horizonte.
  const drop = height * 0.42;
  png(name, width, height, sunPalette, (x, y) => {
    const dx = (x + 0.5 - width / 2) / (width / 2);
    const dy = (height - y - 0.5 + drop) / (height + drop);
    const light = smoothstep(1, 0.12, Math.hypot(dx, dy)) * 0.95;
    if (light <= bayer(x, y)) return 0;
    const tone = light + (bayer(x + 3, y + 5) - 0.5) * 0.35;
    return tone > 0.66 ? 3 : tone > 0.3 ? 2 : 1;
  });
}

mkdirSync(out, { recursive: true });
sun("sun.png", 1280, 320);
sun("sun-small.png", 440, 176);

// Máscara: luz do canto de cima à esquerda, que rareia até o canto oposto. Já sai no tamanho
// final (um ponto = DOT pixels), porque image-rendering não vale para máscara em todo navegador.
const side = 200;
png(
  "light.png",
  side,
  side,
  [
    [0, 0, 0, 0],
    [0, 0, 0, 255],
  ],
  (px, py) => {
    const x = Math.floor(px / DOT);
    const y = Math.floor(py / DOT);
    const far = Math.hypot(x / (side / DOT) - 0.2, y / (side / DOT) - 0.12);
    return 1.02 - far * 0.92 > bayer(x, y) ? 1 : 0;
  },
);
