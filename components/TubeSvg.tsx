import type { Lang, TubeMap } from "@/content/site";
import { t } from "@/lib/i18n";
import { byId, edgeKey, edgePath, labelLayout, radius } from "@/lib/tube";

type Props = {
  map: TubeMap;
  lang: Lang;
  title: string;
  className?: string;
  /** show numbered markers on nodes that carry a "why" call-out */
  markers?: boolean;
  /** node id to highlight (call-out hover) */
  highlight?: string | null;
  /** hide captions (small previews) */
  compact?: boolean;
};

/** Static tube map: double-ruled tubes, round bureaux, names and captions.
 *  Edges carry data-edge and a pathLength of 1 so scroll code can draw them. */
export default function TubeSvg({ map, lang, title, className = "", markers, highlight, compact }: Props) {
  const nodes = byId(map);
  let k = 0;
  const markerOf: Record<string, number> = {};
  if (markers) for (const n of map.nodes) if (n.why) markerOf[n.id] = ++k;

  return (
    <svg className={`tube ${className}`} viewBox={`0 0 ${map.w} ${map.h}`} role="img" aria-label={title}>
      <g>
        {map.edges.map((e) => {
          const d = edgePath(nodes[e.from], nodes[e.to], e.axis ?? map.axis);
          return (
            <g key={edgeKey(e)} data-edge={edgeKey(e)}>
              <path className="t-out" d={d} pathLength={1} />
              <path className="t-in" d={d} pathLength={1} />
            </g>
          );
        })}
      </g>
      {map.nodes.map((n) => {
        const r = radius(n);
        const L = labelLayout(n);
        return (
          <g key={n.id} data-node={n.id} className={highlight === n.id ? "hl" : undefined}>
            <circle className="bureau" cx={n.x} cy={n.y} r={r} />
            {n.big && <circle className="bureau-ring" cx={n.x} cy={n.y} r={r - 7} />}
            <text className="lbl" x={L.label[0]} y={L.label[1]} textAnchor={L.anchor}>
              {t(n.label, lang)}
            </text>
            {n.sub && !compact && (
              <text className="sub" x={L.sub[0]} y={L.sub[1]} textAnchor={L.anchor}>
                {t(n.sub, lang)}
              </text>
            )}
            {markerOf[n.id] && (
              <g className="marker" aria-hidden="true">
                <circle cx={n.x + r * 0.78} cy={n.y - r * 0.78} r={13} />
                <text x={n.x + r * 0.78} y={n.y - r * 0.78 + 4.5} textAnchor="middle">
                  {markerOf[n.id]}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}
