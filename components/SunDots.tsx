/** O sol em pontos, com uma segunda camada mais clara que só aparece perto do mouse (Motion.tsx). */
export function SunDots() {
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-0 dither-sun" />
      <div className="absolute inset-0 sun-lit" />
    </div>
  );
}
