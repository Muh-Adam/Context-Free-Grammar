import type { Tree } from "@/lib/types";

type Placed = { l: string; x: number; y: number; kids: Placed[]; leaf: boolean };

const ISNT = (s: string) => /^[A-Z]$/.test(s);

function layout(t: Tree) {
  let leaf = 0;
  const place = (n: Tree, d: number): Placed => {
    const kids = (n.c ?? []).map((k) => place(k, d + 1));
    if (!kids.length) {
      return { l: n.l, x: leaf++, y: d, kids, leaf: true };
    }
    const x = (kids[0].x + kids[kids.length - 1].x) / 2;
    return { l: n.l, x, y: d, kids, leaf: false };
  };
  const root = place(t, 0);
  const depth = (p: Placed): number => (p.kids.length ? Math.max(...p.kids.map(depth)) : p.y);
  return { root, cols: Math.max(leaf, 1), rows: depth(root) + 1 };
}

export function TreeView({ tree, label }: { tree: Tree; label: string }) {
  const { root, cols, rows } = layout(tree);
  const CW = 56;
  const RH = 62;
  const W = cols * CW + 20;
  const H = rows * RH + 10;
  const nodes: React.ReactNode[] = [];
  const edges: React.ReactNode[] = [];
  const walk = (p: Placed) => {
    const cx = p.x * CW + CW / 2 + 10;
    const cy = p.y * RH + 28;
    p.kids.forEach((k) => {
      const kx = k.x * CW + CW / 2 + 10;
      const ky = k.y * RH + 28;
      edges.push(
        <path key={`e-${p.y}-${p.x}-${k.y}-${k.x}-${k.l}`} d={`M${cx} ${cy + 14} L${kx} ${ky - 14}`} stroke="#6a5fc4" strokeWidth={3} fill="none" />,
      );
      walk(k);
    });
    const nt = ISNT(p.l) && !p.leaf ? true : ISNT(p.l);
    const w = Math.max(30, p.l.length * 14 + 14);
    nodes.push(
      <g key={`n-${p.y}-${p.x}-${p.l}`}>
        <rect x={cx - w / 2} y={cy - 14} width={w} height={28} fill={nt ? "#6e1f56" : "#164a4d"} stroke={nt ? "#e24fc4" : "#4fe3e0"} strokeWidth={3} />
        <text x={cx} y={cy + 6} textAnchor="middle" fontSize={17} fontFamily="ui-monospace, Menlo, monospace" fill="#fff">
          {p.l}
        </text>
      </g>,
    );
  };
  walk(root);
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} shapeRendering="crispEdges">
      {edges}
      {nodes}
    </svg>
  );
}
