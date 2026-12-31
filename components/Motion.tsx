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
  { selector: ".reveal-blur", start: "top 100%", end: "top 66%" },
  { selector: ".row-light", start: "top 90%", end: "top 64%" },
  { selector: ".rail-fill", start: "top 72%", end: "bottom 52%", ease: "none" },
  // Uma coluna de cada vez: o mapa tem 52 semanas.
  { selector: ".grid-sweep", start: "top 88%", end: "top 42%", ease: "steps(52)" },
  { selector: ".sun-rise", start: "top 100%", end: "top 45%" },
  { selector: ".logo-rise", start: "top 100%", end: "top 45%" },
];

function scroll(gsap: Gsap) {
  for (const { selector, start, end, ease = "power2.out" } of rows) {
    for (const el of gsap.utils.toArray<HTMLElement>(selector)) {
      gsap.fromTo(
        el,
        { "--off": 1 },
        {
          "--off": 0,
          ease,
          // clamp: o que já nasce na tela, ou fica perto do fim da página, também chega ao final.
          scrollTrigger: {
            trigger: el,
            start: `clamp(${start})`,
            end: `clamp(${end})`,
            scrub: 0.5,
          },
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

  // Os apps chegam à dock um depois do outro.
  for (const dock of gsap.utils.toArray<HTMLElement>(".dock-stage")) {
    gsap.fromTo(
      dock.querySelectorAll(".dock-pop"),
      { "--off": 1 },
      {
        "--off": 0,
        ease: "back.out(1.6)",
        stagger: 0.3,
        scrollTrigger: { trigger: dock, start: "top 94%", end: "top 62%", scrub: 0.5 },
      },
    );
  }

  // O contador de downloads sobe até o total junto com a entrada dele. Se ela já passou quando o
  // GSAP chega, o número fica como está, em vez de voltar a zero na frente de quem lê.
  for (const el of gsap.utils.toArray<HTMLElement>("[data-count]")) {
    const intro = el.closest(".intro-rise")?.getAnimations()[0];
    const wait = Number(intro?.effect?.getTiming().delay) - Number(intro?.currentTime);
    if (!(wait > 0)) continue;
    const now = { value: 0 };
    const write = () => (el.textContent = Math.round(now.value).toLocaleString(el.dataset.lang));
    write();
    gsap.to(now, {
      value: Number(el.dataset.count),
      delay: wait / 1000,
      duration: 1.6,
      ease: "power3.out",
      onUpdate: write,
    });
  }

  // --drift vai de 1 a -1 enquanto o elemento cruza a tela; no meio dela, tudo está no lugar.
  for (const el of gsap.utils.toArray<HTMLElement>(".scroll-drift")) {
    gsap.fromTo(
      el,
      { "--drift": 1 },
      {
        "--drift": -1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 },
      },
    );
  }

  // Em cada painel, a barra do sistema desce, o sol nasce e a dock sobe. Lado a lado, um por vez.
  gsap.utils.toArray<HTMLElement>(".bar-panel").forEach((panel, i) => {
    const from = () => 70 - (innerWidth >= 1024 ? i : 1) * 12;
    panel.dataset.scroll = "";
    gsap
      .timeline({
        scrollTrigger: {
          trigger: panel,
          start: () => `top ${from()}%`,
          end: () => `top ${from() - 26}%`,
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      })
      .fromTo(panel, { "--native": 0 }, { "--native": 1, ease: "power2.in", duration: 0.45 }, 0)
      .fromTo(panel, { "--pier": 0 }, { "--pier": 1, ease: "back.out(1.3)", duration: 0.6 }, 0.4);
  });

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
        for (const trigger of ScrollTrigger.getAll())
          if (trigger.vars.scrub) trigger.getTween?.()?.progress(1);
        // Abrir uma pergunta ou filtrar os widgets muda a altura da página: refaz as contas.
        let height = document.body.offsetHeight;
        const resize = new ResizeObserver(() => {
          if (document.body.offsetHeight === height) return;
          height = document.body.offsetHeight;
          settle.restart(true);
        });
        const settle = gsap.delayedCall(0.2, () => ScrollTrigger.refresh(true)).pause();
        resize.observe(document.body);
        const stopLight = light(gsap);
        const stopSpots = spots();
        return () => {
          resize.disconnect();
          for (const panel of document.querySelectorAll(".bar-panel[data-scroll]"))
            panel.removeAttribute("data-scroll");
          for (const el of document.querySelectorAll<HTMLElement>("[data-count]"))
            el.textContent = Number(el.dataset.count).toLocaleString(el.dataset.lang);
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
