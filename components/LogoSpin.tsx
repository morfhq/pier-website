"use client";

import { useEffect, useRef, useState } from "react";
import { LogoMark } from "./Logo";

/** Lado de cada ponto do dither, em px de CSS. O canvas tem um pixel por ponto. */
const DOT = 2;
/** Segundos por volta. */
const TURN = 16;
/** Ângulo inicial, que também é a pose parada com prefers-reduced-motion. */
const START = -0.5;
/** Inclinação de frente, em radianos. */
const TILT = 0.2;

const vertexShader = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

// O LogoMark em 3D (as medidas são as do SVG, centradas em 32, 33.5), traçado por raios e
// impresso em dither ordenado: cada ponto é a cor clara ou a escura da peça, sem meio-tom.
const fragmentShader = `
precision highp float;
uniform vec2 uSize;
uniform float uAngle;
uniform float uTilt;

const vec3 PAPER = vec3(0.925, 0.925, 0.933);
const vec3 CORAL = vec3(1.0, 0.388, 0.388);
const vec3 BASE = vec3(0.56, 0.53, 0.55);

float bayer2(vec2 c) { return c.x == 0.0 ? c.y * 3.0 : 2.0 - c.y; }
float bayer4(vec2 c) {
  vec2 a = mod(c, 4.0);
  return (4.0 * bayer2(mod(a, 2.0)) + bayer2(floor(a / 2.0)) + 0.5) / 16.0;
}

// Placa com a silhueta arredondada (r) e as quinas da extrusão suavizadas (e).
float slab(vec3 p, vec2 b, float r, float depth) {
  const float e = 1.1;
  vec2 q = abs(p.xy) - b + r;
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  vec2 w = vec2(d, abs(p.z) - depth) + e;
  return min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - e;
}

float sides(vec3 p) { return slab(vec3(abs(p.x) - 14.5, p.y - 4.0, p.z), vec2(5.5), 3.5, 5.5); }
float middle(vec3 p) { return slab(p - vec3(0.0, 8.5, 0.0), vec2(5.5, 10.0), 3.5, 5.5); }
float base(vec3 p) { return slab(p + vec3(0.0, 11.5, 0.0), vec2(26.0, 7.0), 7.0, 8.0); }
float scene(vec3 p) { return min(min(sides(p), middle(p)), base(p)); }

vec3 normalAt(vec3 p) {
  vec2 h = vec2(0.02, -0.02);
  return normalize(h.xyy * scene(p + h.xyy) + h.yyx * scene(p + h.yyx) +
                   h.yxy * scene(p + h.yxy) + h.xxx * scene(p + h.xxx));
}

float shadowAt(vec3 p, vec3 l, float far) {
  float t = 0.6;
  float s = 1.0;
  for (int i = 0; i < 24; i++) {
    float d = scene(p + l * t);
    s = min(s, 9.0 * d / t);
    t += clamp(d, 0.4, 6.0);
    if (s < 0.01 || t > far) break;
  }
  return clamp(s, 0.0, 1.0);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = (px - 0.5 * uSize) / uSize.y;
  float threshold = bayer4(floor(px));

  float c = cos(uAngle), s = sin(uAngle);
  float ct = cos(uTilt), st = sin(uTilt);
  mat3 tilt = mat3(1.0, 0.0, 0.0, 0.0, ct, -st, 0.0, st, ct);
  mat3 spin = mat3(c, 0.0, s, 0.0, 1.0, 0.0, -s, 0.0, c);
  mat3 view = spin * tilt;
  vec3 ro = view * vec3(0.0, 0.0, 150.0);
  vec3 rd = view * normalize(vec3(uv * 0.36, -1.0));
  vec3 lamp = view * vec3(-46.0, 52.0, 48.0);

  float t = 105.0;
  float d = 1.0;
  for (int i = 0; i < 72; i++) {
    d = scene(ro + rd * t);
    if (d < 0.02 || t > 200.0) break;
    t += d;
  }

  if (d > 0.1) {
    gl_FragColor = vec4(0.0);
    return;
  }

  vec3 p = ro + rd * t;
  vec3 n = normalAt(p);
  vec3 toLamp = lamp - p;
  float reach = length(toLamp);
  vec3 l = toLamp / reach;

  vec3 ink = BASE;
  if (middle(p) < 0.1) ink = CORAL;
  else if (sides(p) < 0.1) ink = PAPER;
  else if (length(p.xy + vec2(0.0, 11.5)) < 2.2 && abs(p.z) > 7.0) ink = CORAL * 1.6;

  float light = max(dot(n, l), 0.0) * shadowAt(p, l, reach) * pow(72.0 / reach, 2.0);
  float rim = pow(1.0 - max(dot(n, -rd), 0.0), 3.0);
  float lum = 0.1 + 0.8 * light + 0.45 * rim;
  gl_FragColor = vec4(lum > threshold ? ink : ink * 0.16, 1.0);
}`;

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexShader],
    [gl.FRAGMENT_SHADER, fragmentShader],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** O símbolo do Pier girando, em dither. Sem WebGL, mostra o símbolo parado. */
export function LogoSpin({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: true });
    const program = gl && createProgram(gl);
    if (!gl || !program) {
      setFailed(true);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    gl.useProgram(program);
    const uSize = gl.getUniformLocation(program, "uSize");
    const uAngle = gl.getUniformLocation(program, "uAngle");
    const uTilt = gl.getUniformLocation(program, "uTilt");

    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let angle = START;
    let last = 0;
    let frame = 0;
    let visible = false;
    // O mouse vira o símbolo para o lado dele, e a rolagem dá um empurrão no giro.
    const lean = { x: 0, y: 0, toX: 0, toY: 0 };
    let push = 0;
    let scrolled = window.scrollY;

    const draw = () => {
      gl.uniform2f(uSize, canvas.width, canvas.height);
      gl.uniform1f(uAngle, still.matches ? START : angle + lean.x);
      gl.uniform1f(uTilt, still.matches ? TILT : TILT + lean.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const tick = (now: number) => {
      // O limite evita um salto depois de a aba ficar em segundo plano.
      const seconds = Math.min(now - last, 50) / 1000;
      const ease = 1 - Math.exp(-seconds * 5);
      lean.x += (lean.toX - lean.x) * ease;
      lean.y += (lean.toY - lean.y) * ease;
      push *= Math.exp(-seconds * 2.5);
      angle += (seconds / TURN) * Math.PI * 2 + push * seconds;
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    };
    // Só anima com o símbolo na tela.
    const update = () => {
      cancelAnimationFrame(frame);
      if (visible && !still.matches) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      } else draw();
    };

    const resize = new ResizeObserver(() => {
      canvas.width = Math.max(1, Math.round(canvas.clientWidth / DOT));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight / DOT));
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw();
    });
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      update();
    });
    const point = (event: PointerEvent) => {
      if (!visible || event.pointerType === "touch") return;
      const box = canvas.getBoundingClientRect();
      const clamp = (n: number) => Math.min(Math.max(n, -1), 1);
      lean.toX = clamp((event.clientX - box.left - box.width / 2) / (innerWidth / 2)) * -0.7;
      lean.toY = clamp((event.clientY - box.top - box.height / 2) / (innerHeight / 2)) * 0.35;
    };
    const nudge = () => {
      const by = window.scrollY - scrolled;
      scrolled = window.scrollY;
      if (visible) push = Math.min(Math.max(push + by * 0.01, -5), 5);
    };
    window.addEventListener("pointermove", point, { passive: true });
    window.addEventListener("scroll", nudge, { passive: true });
    resize.observe(canvas);
    intersection.observe(canvas);
    still.addEventListener("change", update);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", point);
      window.removeEventListener("scroll", nudge);
      resize.disconnect();
      intersection.disconnect();
      still.removeEventListener("change", update);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  if (failed) {
    return (
      <div aria-hidden="true" className={`flex items-center justify-center ${className}`}>
        <LogoMark size={200} />
      </div>
    );
  }
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`block [image-rendering:pixelated] ${className}`}
    />
  );
}
