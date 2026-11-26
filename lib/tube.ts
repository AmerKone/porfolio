import type { MapEdge, MapNode, TubeMap } from "@/content/site";

export const radius = (n: MapNode) => (n.big ? 30 : 22);

/** A tube between two bureaux: straight when aligned, otherwise an S-bend
 *  whose tangents follow the map's axis (or the edge's own override). */
export function edgePath(a: MapNode, b: MapNode, axis: "h" | "v"): string {
  if (a.y === b.y || a.x === b.x) return `M${a.x} ${a.y} L${b.x} ${b.y}`;
  if (axis === "h") {
    const mx = (a.x + b.x) / 2;
    return `M${a.x} ${a.y} C${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}`;
  }
  const my = (a.y + b.y) / 2;
  return `M${a.x} ${a.y} C${a.x} ${my} ${b.x} ${my} ${b.x} ${b.y}`;
}

export function byId(map: TubeMap): Record<string, MapNode> {
  return Object.fromEntries(map.nodes.map((n) => [n.id, n]));
}

export function edgeKey(e: MapEdge) {
  return `${e.from}-${e.to}`;
}

/** Text anchor and offsets for a node's name (first) and caption (second). */
export function labelLayout(n: MapNode) {
  const r = radius(n);
  switch (n.labelPos ?? "split") {
    case "above":
      return { anchor: "middle" as const, label: [n.x, n.y - r - 34], sub: [n.x, n.y - r - 14] };
    case "below":
      return { anchor: "middle" as const, label: [n.x, n.y + r + 26], sub: [n.x, n.y + r + 46] };
    case "right":
      return { anchor: "start" as const, label: [n.x + r + 14, n.y - 2], sub: [n.x + r + 14, n.y + 18] };
    case "aboveLeft":
      return { anchor: "end" as const, label: [n.x + r, n.y - r - 34], sub: [n.x + r, n.y - r - 14] };
    case "aboveRight":
      return { anchor: "start" as const, label: [n.x - r, n.y - r - 34], sub: [n.x - r, n.y - r - 14] };
    case "left":
      return { anchor: "end" as const, label: [n.x - r - 14, n.y - 2], sub: [n.x - r - 14, n.y + 18] };
    default:
      return { anchor: "middle" as const, label: [n.x, n.y - r - 16], sub: [n.x, n.y + r + 26] };
  }
}
