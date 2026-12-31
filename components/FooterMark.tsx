"use client";

import { useEffect, useRef } from "react";
import { markPieces, markSize } from "./footerMarkPaths";
import { allowMotion, loadGsap } from "./gsap";

/** Lado de cada ponto, em px de CSS, como na logo que gira. */
const DOT = 2;
/** Segundos para o rastro do mouse perder dois terços da força. */
const TRAIL = 0.5;

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((n) => (n + 0.5) / 16);
const threshold = (x: number, y: number) => BAYER[(y & 3) * 4 + (x & 3)]!;

/** As cores do pontilhado como inteiros da ImageData: o coral e ele quase apagado. */
function readInk(canvas: HTMLCanvasElement) {
  const probe = document.createElement("canvas").getContext("2d")!;
  probe.fillStyle = getComputedStyle(canvas).color;
  probe.fillRect(0, 0, 1, 1);
  const [r, g, b] = probe.getImageData(0, 0, 1, 1).data as unknown as [number, number, number];
  const pack = (k: number) =>
    new Uint32Array(new Uint8ClampedArray([r * k, g * k, b * k, 255]).buffer)[0]!;
  return { on: pack(1), off: pack(0.16) };
}

/**
 * O símbolo e o nome, enormes, cortados pelo fim da página. As peças sobem com a rolagem e, onde o
 * mouse passa, o cinza vira coral em dither e volta aos poucos.
 */
export function FooterMark() {
  const root = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = root.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const mask = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    if (!box || !canvas || !ctx || !mask) return;

    let alive = true;
    let stop = () => {};

    void loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (!alive) return;
      const groups = [...box.querySelectorAll<SVGPathElement>("path")];
      const paths = markPieces.map(({ path }) => new Path2D(path));
      const offsets = markPieces.map(() => ({ y: 0 }));
      const ink = readInk(canvas);
      const still = matchMedia("(prefers-reduced-motion: reduce)");

      let cols = 0;
      let lines = 0;
      let image = ctx.createImageData(1, 1);
      let pixels = new Uint32Array(image.data.buffer);
      let heat = new Float32Array(1);
      let shape: Uint8ClampedArray = new Uint8ClampedArray(4);
      // Só os pontos que caem dentro das peças.
      let inside: number[] = [];
      let moved = true;
      let running = false;

      // Onde a luz está (em pontos), onde estava no quadro anterior e a força dela.
      const lens = { x: 0, y: 0, power: 0 };
      const last = { x: 0, y: 0 };

      /** Redesenha a máscara com as peças onde a rolagem as deixou. */
      const trace = () => {
        const k = cols / markSize.width;
        mask.setTransform(1, 0, 0, 1, 0, 0);
        mask.clearRect(0, 0, cols, lines);
        paths.forEach((path, i) => {
          mask.setTransform(k, 0, 0, k, 0, offsets[i]!.y * k);
          mask.globalAlpha = markPieces[i]!.opacity;
          mask.fill(path);
        });
        shape = mask.getImageData(0, 0, cols, lines).data;
        inside = [];
        for (let i = 0; i < cols * lines; i++) {
          if (shape[i * 4 + 3]! >= 60) inside.push(i);
        }
        pixels.fill(0);
        moved = false;
      };

      const tick = (_time: number, delta: number) => {
        if (moved) trace();
        const fade = still.matches ? 0 : Math.exp(-delta / 1000 / TRAIL);
        const radius = Math.min(Math.max(cols * 0.13, 34), 85);
        // Distância até o caminho desde o último quadro, para um gesto rápido não deixar buracos.
        const dx = lens.x - last.x;
        const dy = lens.y - last.y;
        const length = dx * dx + dy * dy || 1;
        let hottest = 0;

        for (const i of inside) {
          const x = i % cols;
          const y = (i - x) / cols;
          const along = Math.min(Math.max(((x - last.x) * dx + (y - last.y) * dy) / length, 0), 1);
          const nx = x - last.x - dx * along;
          const ny = y - last.y - dy * along;
          const square = nx * nx + ny * ny;
          let h = heat[i]! * fade;
          if (square < radius * radius) {
            const near = 1 - Math.sqrt(square) / radius;
            h = Math.max(h, near * (2 - near) * lens.power);
          }
          heat[i] = h;
          if (h > hottest) hottest = h;

          if (h * 1.6 < threshold(x, y)) pixels[i] = 0;
          else {
            // Mais ralo embaixo, onde o cinza também some.
            const depth = 0.86 - 0.66 * (y / lines);
            const tone = depth * (0.4 + 0.6 * h) * (0.4 + (0.6 * shape[i * 4 + 3]!) / 255);
            pixels[i] = tone > threshold(x + 1, y + 2) ? ink.on : ink.off;
          }
        }
        ctx.putImageData(image, 0, 0);
        last.x = lens.x;
        last.y = lens.y;

        // Apagou tudo e não há mouse: para até o próximo gesto.
        if (hottest < 0.02 && lens.power < 0.02) {
          ctx.clearRect(0, 0, cols, lines);
          heat.fill(0);
          gsap.ticker.remove(tick);
          running = false;
        }
      };

      const start = () => {
        if (running) return;
        running = true;
        gsap.ticker.add(tick);
      };

      const follow = { duration: 0.28, ease: "power3" };
      const toX = gsap.quickTo(lens, "x", follow);
      const toY = gsap.quickTo(lens, "y", follow);
      const toPower = gsap.quickTo(lens, "power", { duration: 0.35, ease: "power2" });
      let sweep: gsap.core.Timeline | undefined;

      const move = (event: PointerEvent) => {
        sweep?.kill();
        const area = canvas.getBoundingClientRect();
        const x = (event.clientX - area.left) / DOT;
        const y = (event.clientY - area.top) / DOT;
        if (lens.power < 0.02) {
          // Chegou agora: a luz nasce no mouse, sem atravessar a marca.
          lens.x = last.x = x;
          lens.y = last.y = y;
          toX(x, x);
          toY(y, y);
        } else {
          toX(x);
          toY(y);
        }
        toPower(1);
        start();
      };
      const leave = () => toPower(0);

      const resize = new ResizeObserver(() => {
        cols = canvas.width = mask.canvas.width = Math.max(1, Math.round(box.clientWidth / DOT));
        lines =
          canvas.height =
          mask.canvas.height =
            Math.max(1, Math.round(box.clientHeight / DOT));
        image = ctx.createImageData(cols, lines);
        pixels = new Uint32Array(image.data.buffer);
        heat = new Float32Array(cols * lines);
        moved = true;
      });
      resize.observe(box);
      box.addEventListener("pointermove", move, { passive: true });
      box.addEventListener("pointerdown", move, { passive: true });
      box.addEventListener("pointerleave", leave);
      box.addEventListener("pointercancel", leave);

      const media = gsap.matchMedia();
      media.add(allowMotion, () => {
        const place = () => {
          offsets.forEach(({ y }, i) => groups[i]!.setAttribute("transform", `translate(0 ${y})`));
          moved = true;
        };
        gsap.fromTo(
          offsets,
          { y: (i: number) => 150 + i * 26 },
          {
            y: 0,
            ease: "power2.out",
            stagger: 0.07,
            onUpdate: place,
            scrollTrigger: { trigger: box, start: "top bottom", end: "bottom bottom", scrub: 0.5 },
          },
        );
        place();
        // Uma passada de luz na primeira vez que a marca aparece, para convidar o mouse.
        ScrollTrigger.create({
          trigger: box,
          start: "bottom bottom+=40",
          once: true,
          onEnter: () => {
            if (lens.power > 0.02) return;
            lens.x = last.x = -cols * 0.1;
            lens.y = last.y = lines * 0.5;
            sweep = gsap
              .timeline({ delay: 0.3, onStart: start })
              .to(lens, { power: 1, duration: 0.2 }, 0)
              .to(lens, { x: () => cols * 1.1, duration: 1.5, ease: "power1.inOut" }, 0)
              .to(lens, { power: 0, duration: 0.3 }, 1.3);
          },
        });
        return () => groups.forEach((group) => group.removeAttribute("transform"));
      });

      stop = () => {
        media.revert();
        sweep?.kill();
        gsap.killTweensOf(lens);
        gsap.ticker.remove(tick);
        resize.disconnect();
        box.removeEventListener("pointermove", move);
        box.removeEventListener("pointerdown", move);
        box.removeEventListener("pointerleave", leave);
        box.removeEventListener("pointercancel", leave);
      };
    });

    return () => {
      alive = false;
      stop();
    };
  }, []);

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="relative mx-auto max-w-[1112px] overflow-hidden select-none"
    >
      <svg
        viewBox={`0 0 ${markSize.width} ${markSize.height}`}
        fill="currentColor"
        className="block w-full text-fg-4 footer-mark"
      >
        {markPieces.map(({ path, opacity }) => (
          <path key={path} d={path} opacity={opacity} />
        ))}
      </svg>
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 size-full text-coral [image-rendering:pixelated]"
      />
    </div>
  );
}
