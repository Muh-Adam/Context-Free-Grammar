import { PALETTE, SPRITES, type SpriteId } from "@/lib/sprites";

type Props = {
  id: SpriteId;
  /** ukuran satu piksel logis, dalam px layar */
  px?: number;
  label?: string;
  className?: string;
  tint?: string; // warna bayangan/siluet, mis. untuk artefak terkunci
  silhouette?: boolean;
};

export function Sprite({ id, px = 4, label, className, silhouette }: Props) {
  const rows = SPRITES[id];
  const w = Math.max(...rows.map((r) => r.length));
  const h = rows.length;
  const rects: React.ReactNode[] = [];
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      if (ch === "." || !PALETTE[ch]) {
        x++;
        continue;
      }
      let run = 1;
      while (x + run < row.length && row[x + run] === ch) run++;
      rects.push(
        <rect key={`${x}-${y}`} x={x} y={y} width={run} height={1} fill={silhouette ? "#2a2540" : PALETTE[ch]} />,
      );
      x += run;
    }
  });
  return (
    <svg
      className={`sprite ${className ?? ""}`}
      width={w * px}
      height={h * px}
      viewBox={`0 0 ${w} ${h}`}
      shapeRendering="crispEdges"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {rects}
    </svg>
  );
}
