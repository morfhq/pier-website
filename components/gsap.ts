/** O GSAP só é baixado no navegador, depois da hidratação, para não pesar na primeira pintura. */
async function load() {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
  ]);
  gsap.registerPlugin(ScrollTrigger);
  return { gsap, ScrollTrigger };
}

let loaded: ReturnType<typeof load> | undefined;

export const loadGsap = () => (loaded ??= load());

export const allowMotion = "(prefers-reduced-motion: no-preference)";
