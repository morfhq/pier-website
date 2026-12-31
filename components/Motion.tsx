"use client";

import { useEffect } from "react";
import { allowMotion, loadGsap } from "./gsap";

type Gsap = Awaited<ReturnType<typeof loadGsap>>["gsap"];

/**
 * O que a rolagem controla: o CSS de cada classe (globals.css) diz como o elemento fica com --off
 * em 1, e aqui --off vai a 0 conforme ele sobe pela tela.
 */
const rows = [
  { selector: ".reveal", start: "top 96%", end: "top 62%" },
  { selector: ".reveal-blur", start: "top 100%", end: "top 58%" },
  { selector: ".row-light", start: "top 86%", end: "top 60%" },
  { selector: ".rail-fill", start: "top 72%", end: "bottom 52%" },
] as const;

function scroll(gsap: Gsap) {
  for (const { selector, start, end } of rows) {
    for (const el of gsap.utils.toArray<HTMLElement>(selector)) {
      gsap.fromTo(
        el,
        { "--off": 1 },
        {
          "--off": 0,
          ease: selector === ".rail-fill" ? "none" : "power2.out",
          scrollTrigger: { trigger: el, start, end, scrub: 0.5 },
        },
      );
    }
  }

  for (const stage of gsap.utils.toArray<HTMLElement>(".word-stage")) {
    gsap.fromTo(
      stage.querySelectorAll(".word-light"),
      { "--off": 1 },
      {
        "--off": 0,
        ease: "none",
        stagger: 0.25,
        scrollTrigger: { trigger: stage, start: "top 78%", end: "bottom 45%", scrub: 0.5 },
      },
    );
  }

  // O sol se põe atrás da dock enquanto o título sobe e some.
  const hero = document.getElementById("top");
  if (hero) {
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: hero, start: "top 72px", end: "bottom 15%", scrub: 0.5 },
      })
      .to("#hero-intro", { y: -70, autoAlpha: 0, duration: 0.7 }, 0)
      .to("#hero-sun", { y: 210, duration: 1 }, 0);
  }
}

/** Acende os pontos do sol e move o sol de leve, seguindo o mouse. */
function light(gsap: Gsap) {
  const cleanups = gsap.utils.toArray<HTMLElement>(".sun-lit").map((lit) => {
    const area = lit.closest<HTMLElement>("section") ?? lit;
    const options = { duration: 0.5, ease: "power3" };
    const x = gsap.quickTo(lit, "--mx", options);
    const y = gsap.quickTo(lit, "--my", options);
    const glow = gsap.quickTo(lit, "opacity", options);
    const drift = gsap.quickTo(lit.parentElement, "x", { duration: 1.2, ease: "power3" });

    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const box = lit.getBoundingClientRect();
      x(event.clientX - box.left);
      y(event.clientY - box.top);
      glow(1);
      drift(((event.clientX - innerWidth / 2) / innerWidth) * -28);
    };
    const leave = () => {
      glow(0);
      drift(0);
    };
    area.addEventListener("pointermove", move, { passive: true });
    area.addEventListener("pointerleave", leave);
    return () => {
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
    };
  });
  return () => cleanups.forEach((clean) => clean());
}

/** O brilho dos cards fica embaixo do mouse. */
function spots() {
  const move = (event: PointerEvent) => {
    const card = (event.target as Element).closest?.<HTMLElement>(".spot-card");
    if (!card) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty("--px", `${event.clientX - box.left}px`);
    card.style.setProperty("--py", `${event.clientY - box.top}px`);
  };
  document.addEventListener("pointermove", move, { passive: true });
  return () => document.removeEventListener("pointermove", move);
}

/** Animações de rolagem e de mouse da página inteira. Sem JavaScript, tudo fica no estado final. */
export function Motion() {
  useEffect(() => {
    let alive = true;
    let revert = () => {};
    void loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (!alive) return;
      const media = gsap.matchMedia();
      media.add(allowMotion, () => {
        scroll(gsap);
        // Quem já está na tela quando o GSAP chega vai direto ao ponto certo, sem piscar.
        ScrollTrigger.refresh();
        for (const trigger of ScrollTrigger.getAll()) trigger.getTween?.()?.progress(1);
        const stopLight = light(gsap);
        const stopSpots = spots();
        return () => {
          stopLight();
          stopSpots();
        };
      });
      revert = () => media.revert();
    });
    return () => {
      alive = false;
      revert();
    };
  }, []);
  return null;
}
