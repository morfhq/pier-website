import { useId } from "react";
import { contributionPaths, type GridGeometry } from "@/lib/contributions";

const fills = ["fill-gh-0", "fill-gh-1", "fill-gh-2", "fill-gh-3", "fill-gh-4"];

type ContributionGridProps = GridGeometry & {
  label?: string;
  className?: string;
  /** O mapa enche da esquerda para a direita com a rolagem (grid-sweep, em Motion.tsx). */
  sweep?: boolean;
};

export function ContributionGrid({ label, className, sweep, ...geometry }: ContributionGridProps) {
  const id = useId();
  const { width, height, paths } = contributionPaths(geometry);
  return (
    <div className={`overflow-hidden ${className ?? ""}`}>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="block max-w-none"
        {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      >
        {sweep ? (
          <>
            <path d={paths[0]} className={fills[0]} />
            {/* Cada nível é desenhado uma vez e usado duas: apagado no fundo e aceso por cima. */}
            <defs>
              {paths.slice(1).map((d, i) => (
                <path key={i} id={`${id}${i}`} d={d} />
              ))}
            </defs>
            {paths.slice(1).map((_, i) => (
              <use key={i} href={`#${id}${i}`} className={fills[0]} />
            ))}
            <g className="grid-sweep">
              {paths.slice(1).map((_, i) => (
                <use key={i} href={`#${id}${i}`} className={fills[i + 1]} />
              ))}
            </g>
          </>
        ) : (
          paths.map((d, level) => d && <path key={level} d={d} className={fills[level]} />)
        )}
      </svg>
    </div>
  );
}
