"use client";

import { useEffect, useRef } from "react";

/**
 * Troca a barra do sistema pela dock quando a demonstração aparece na tela, uma vez. Depois quem
 * manda é o seletor; se a pessoa mexer nele antes, a troca automática não acontece.
 */
export function StageAutoSwap() {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const stage = marker.current?.closest(".bar-stage");
    const pier = stage?.querySelector<HTMLInputElement>('input[value="pier"]');
    if (!stage || !pier || !marker.current) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      timer = setTimeout(() => (pier.checked = true), 700);
    });
    observer.observe(marker.current);

    function stop() {
      observer.disconnect();
      clearTimeout(timer);
    }
    stage.addEventListener("change", stop);
    return () => {
      stop();
      stage.removeEventListener("change", stop);
    };
  }, []);

  // Fica na altura das barras: a troca só começa quando elas estão à vista.
  return <span ref={marker} className="absolute bottom-6 left-0 size-px" />;
}
