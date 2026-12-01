import { Database, Monitor, Network, Radar, ShieldCheck, ShoppingCart, UserRound, Wallet } from "lucide-react";
import { DiagramNode as Node } from "./DiagramNode";

const services = [
  { label: "Users", icon: UserRound, cx: 64 },
  { label: "Orders", icon: ShoppingCart, cx: 200 },
  { label: "Payments", icon: Wallet, cx: 336 },
];

/** Request paths: client → gateway → each service. Dots travel along these. */
const routes = ["M200 48 V88", "M200 134 V160 H64 V186", "M200 134 V186", "M200 134 V160 H336 V186"];

/** A simplified, animated map of the microservices concepts being learned. */
export function MicroservicesMap() {
  return (
    <figure>
      <div className="dot-grid rounded-xl border border-ink-line p-3 sm:p-4">
        <svg viewBox="0 0 400 290" role="img" aria-labelledby="ms-map-title" className="h-auto w-full">
          <title id="ms-map-title">
            A client calls an API gateway, which routes requests to three independent services, each with its own
            database. Security and service discovery sit beside the gateway.
          </title>

          {/* Soft glow behind the gateway */}
          <defs>
            <radialGradient id="ms-glow">
              <stop offset="0%" stopColor="var(--hue)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="var(--hue)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="200" cy="111" rx="130" ry="60" fill="url(#ms-glow)" />

          {/* Connectors */}
          <g fill="none" strokeWidth={1.2} className="stroke-(--hue)/55">
            {routes.map((d) => (
              <path key={d} d={d} className="flow-line" />
            ))}
            {services.map((s) => (
              <path key={s.cx} d={`M${s.cx} 228 V252`} className="stroke-white/25" />
            ))}
            <path d="M100 111 H120 M280 111 H300" className="stroke-white/30 [stroke-dasharray:2_3]" />
          </g>

          {/* Requests travelling along the routes */}
          {routes.map((d, i) => (
            <circle
              key={d}
              r={3}
              className="travel-dot fill-(--hue)"
              style={{ offsetPath: `path("${d}")`, animationDelay: `${i === 0 ? 0 : 0.9 + i * 0.25}s` }}
            />
          ))}

          <Node x={150} y={10} w={100} h={38} label="Client" icon={Monitor} />
          <Node x={8} y={93} w={92} h={36} label="Security" icon={ShieldCheck} tone="quiet" />
          <Node x={120} y={88} w={160} h={46} label="API Gateway" icon={Network} tone="hub" />
          <Node x={300} y={93} w={92} h={36} label="Discovery" icon={Radar} tone="quiet" />

          {services.map((s) => (
            <g key={s.label}>
              <Node x={s.cx - 56} y={186} w={112} h={42} label={s.label} icon={s.icon} />
              <Node x={s.cx - 34} y={252} w={68} h={28} label="DB" icon={Database} tone="quiet" />
            </g>
          ))}
        </svg>
      </div>
      <figcaption className="mt-3 text-[13px] text-ink-muted">
        Independent services behind one gateway — each owns its data.
      </figcaption>
    </figure>
  );
}
