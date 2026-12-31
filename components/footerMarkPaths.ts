/**
 * A marca do fim da página em contornos, na área de 1112 x 345: o símbolo e o nome em Geist Bold.
 * Cada peça é separada porque entra na tela por conta própria.
 */
export const markSize = { width: 1112, height: 345 } as const;

/** Um retângulo do LogoMark (viewBox de 64), levado para a área da marca. */
function block(x: number, y: number, w: number, h: number, r: number) {
  const k = 345 / 52;
  const [left, top, width, height, radius] = [(x - 6) * k, 61 + (y - 15) * k, w * k, h * k, r * k];
  const arc = (dx: number, dy: number) => `a${radius} ${radius} 0 0 1 ${dx} ${dy}`;
  return [
    `M${left + radius} ${top}h${width - 2 * radius}${arc(radius, radius)}`,
    `v${height - 2 * radius}${arc(-radius, radius)}h${2 * radius - width}${arc(-radius, -radius)}`,
    `v${2 * radius - height}${arc(radius, -radius)}z`,
  ].join("");
}

export const markPieces: { path: string; opacity: number }[] = [
  { path: block(6, 38, 52, 14, 7), opacity: 0.5 },
  { path: block(12, 24, 11, 11, 3.5), opacity: 1 },
  { path: block(26.5, 15, 11, 20, 3.5), opacity: 1 },
  { path: block(41, 24, 11, 11, 3.5), opacity: 1 },
  {
    path: "M495.2 393L435.2 393L435.2 118.6L492.8 118.6L493.6 150.6Q503.2 132.6 519.6 123.2Q536 113.8 557.2 113.8L557.2 113.8Q587.2 113.8 607.4 128.6Q627.6 143.4 637.6 168.8Q647.6 194.2 647.6 225.8L647.6 225.8Q647.6 257.4 637.4 282.8Q627.2 308.2 607 323Q586.8 337.8 556.8 337.8L556.8 337.8Q536.8 337.8 520.4 328.6Q504.0 319.4 495.2 303L495.2 303L495.2 393ZM540.4 291.8L540.4 291.8Q561.6 291.8 573.8 274.2Q586 256.6 586 225.8L586 225.8Q586 195 573.8 177.4Q561.6 159.8 540.4 159.8L540.4 159.8Q519.2 159.8 507.2 176.6Q495.2 193.4 495.2 225.8L495.2 225.8Q495.2 258.2 507.0 275Q518.8 291.8 540.4 291.8Z",
    opacity: 1,
  },
  {
    path: "M728.8 333L668.8 333L668.8 118.6L728.8 118.6L728.8 333ZM729.6 92.2L667.6 92.2L667.6 44.2L729.6 44.2L729.6 92.2Z",
    opacity: 1,
  },
  {
    path: "M857.6 337.8L857.6 337.8Q824.8 337.8 800.6 323.8Q776.4 309.8 763 284.8Q749.6 259.8 749.6 225.8L749.6 225.8Q749.6 192.2 762.8 167Q776 141.8 800.2 127.8Q824.4 113.8 857.2 113.8L857.2 113.8Q889.2 113.8 912.8 127.8Q936.4 141.8 949.4 167.8Q962.4 193.8 962.4 229.8L962.4 229.8L962.4 241.8L811.6 241.8Q812.8 267.4 825.4 279.8Q838 292.2 858.8 292.2L858.8 292.2Q890 292.2 898.8 266.2L898.8 266.2L959.2 269.8Q950.4 301.8 923.4 319.8Q896.4 337.8 857.6 337.8ZM811.6 205L811.6 205L900.8 205Q899.6 181.4 887.8 169.8Q876 158.2 857.2 158.2L857.2 158.2Q838.4 158.2 826.2 170.4Q814 182.6 811.6 205Z",
    opacity: 1,
  },
  {
    path: "M1043.2 333L983.2 333L983.2 118.6L1040 118.6L1041.6 161.4Q1048 139 1060.4 128.8Q1072.8 118.6 1092.4 118.6L1092.4 118.6L1112 118.6L1112 168.2L1092.4 168.2Q1067.2 168.2 1055.2 178.4Q1043.2 188.6 1043.2 212.6L1043.2 212.6L1043.2 333Z",
    opacity: 1,
  },
];
