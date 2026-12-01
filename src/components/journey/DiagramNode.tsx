import type { LucideIcon } from "lucide-react";

/** A labelled box used by the learning-journey diagrams (drawn inside an SVG). */
export type DiagramNodeProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  icon: LucideIcon;
  tone?: "default" | "hub" | "quiet";
};

export function DiagramNode({ x, y, w, h, label, icon: Icon, tone = "default" }: DiagramNodeProps) {
  const hub = tone === "hub";
  // Icon + label are centred as one group; 6.4px approximates one mono character at this size.
  const textWidth = label.length * 6.4;
  const start = x + (w - (14 + 7 + textWidth)) / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={9} className="fill-ink" />
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={9}
        className={
          hub
            ? "fill-(--hue)/15 stroke-(--hue)"
            : tone === "quiet"
              ? "fill-white/[0.02] stroke-white/15 [stroke-dasharray:3_3]"
              : "fill-white/[0.05] stroke-white/20"
        }
        strokeWidth={hub ? 1.5 : 1}
      />
      <Icon
        x={start}
        y={y + h / 2 - 7}
        width={14}
        height={14}
        strokeWidth={1.6}
        className={hub || tone === "default" ? "text-(--hue)" : "text-ink-muted"}
      />
      <text
        x={start + 21}
        y={y + h / 2 + 3.5}
        className={`font-mono text-[10.5px] ${hub ? "fill-ink-fg font-semibold" : "fill-ink-fg/85"}`}
      >
        {label}
      </text>
    </g>
  );
}
