/**
 * Um parágrafo grande em que cada palavra acende conforme a página rola (Motion.tsx e
 * word-light em globals.css). As palavras ficam em spans com espaços de verdade entre elas: para leitores de
 * tela e buscadores é um texto corrido.
 */
export function Manifesto({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <section className="border-t border-line-8 px-6 py-[clamp(120px,24vh,240px)]">
      <p className="word-stage m-0 mx-auto max-w-[1000px] text-[clamp(30px,4.6vw,60px)] leading-[1.14] font-semibold tracking-[-0.04em]">
        {words.map((word, i) => (
          <span key={i}>
            <span className="word-light">{word}</span>{" "}
          </span>
        ))}
      </p>
    </section>
  );
}
