/**
 * Um parágrafo grande em que cada palavra acende conforme a página rola, só com CSS (word-light
 * em globals.css). As palavras ficam em spans com espaços de verdade entre elas: para leitores de
 * tela e buscadores é um texto corrido.
 */
export function Manifesto({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <section className="border-t border-line-8 px-6 py-[clamp(120px,24vh,240px)]">
      <p
        style={{ "--words": words.length } as React.CSSProperties}
        className="m-0 mx-auto max-w-[1000px] text-[clamp(30px,4.6vw,60px)] leading-[1.14] font-semibold tracking-[-0.04em] word-stage"
      >
        {words.map((word, i) => (
          <span key={i}>
            <span style={{ "--w": i } as React.CSSProperties} className="word-light">
              {word}
            </span>{" "}
          </span>
        ))}
      </p>
    </section>
  );
}
