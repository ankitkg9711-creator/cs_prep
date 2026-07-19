import type { LogicCircuitData, LogicGateNode } from "@/content/types";

// Reusable SVG logic gates with correct IEC/ANSI-style shapes.
// Each gate is drawn inside a 60x40 local coordinate box.

interface GateProps { x: number; y: number; label?: string; kind: LogicGateNode["kind"] }

function GateShape({ kind }: { kind: LogicGateNode["kind"] }) {
  const stroke = "currentColor";
  const fill = "none";
  const invertBubble = <circle cx="62" cy="20" r="3" fill={fill} stroke={stroke} strokeWidth="1.5" />;

  switch (kind) {
    case "AND":
      return <path d="M0 0 H30 A20 20 0 0 1 30 40 H0 Z" fill={fill} stroke={stroke} strokeWidth="1.5" />;
    case "NAND":
      return <g><path d="M0 0 H28 A20 20 0 0 1 28 40 H0 Z" fill={fill} stroke={stroke} strokeWidth="1.5" />{invertBubble}</g>;
    case "OR":
      return <path d="M-2 0 Q 20 20 -2 40 Q 25 40 55 20 Q 25 0 -2 0 Z" fill={fill} stroke={stroke} strokeWidth="1.5" />;
    case "NOR":
      return <g><path d="M-2 0 Q 20 20 -2 40 Q 23 40 53 20 Q 23 0 -2 0 Z" fill={fill} stroke={stroke} strokeWidth="1.5" />{invertBubble}</g>;
    case "XOR":
      return (
        <g>
          <path d="M-6 0 Q 16 20 -6 40" fill={fill} stroke={stroke} strokeWidth="1.5" />
          <path d="M-2 0 Q 20 20 -2 40 Q 25 40 55 20 Q 25 0 -2 0 Z" fill={fill} stroke={stroke} strokeWidth="1.5" />
        </g>
      );
    case "XNOR":
      return (
        <g>
          <path d="M-6 0 Q 16 20 -6 40" fill={fill} stroke={stroke} strokeWidth="1.5" />
          <path d="M-2 0 Q 20 20 -2 40 Q 23 40 53 20 Q 23 0 -2 0 Z" fill={fill} stroke={stroke} strokeWidth="1.5" />
          {invertBubble}
        </g>
      );
    case "NOT":
      return (
        <g>
          <path d="M0 0 L 55 20 L 0 40 Z" fill={fill} stroke={stroke} strokeWidth="1.5" />
          {invertBubble}
        </g>
      );
    case "BUFFER":
      return <path d="M0 0 L 55 20 L 0 40 Z" fill={fill} stroke={stroke} strokeWidth="1.5" />;
  }
}

function GateAt({ x, y, kind, label }: GateProps) {
  return (
    <g transform={`translate(${x}, ${y})`} className="text-foreground">
      <GateShape kind={kind} />
      {label && (
        <text x="30" y="55" textAnchor="middle" className="fill-current text-[10px]">
          {label}
        </text>
      )}
      <text x="30" y="22" textAnchor="middle" className="fill-current text-[9px] font-medium">
        {kind}
      </text>
    </g>
  );
}

export function LogicCircuit({ data }: { data: LogicCircuitData }) {
  const width = data.width ?? 420;
  const height = data.height ?? 240;

  const points: Record<string, { x: number; y: number }> = {};
  data.inputs.forEach((i) => (points[i.id] = { x: i.x + 20, y: i.y }));
  data.outputs.forEach((o) => (points[o.id] = { x: o.x, y: o.y }));
  data.gates.forEach((g) => {
    // input ports on left, output port on right
    const inA = { x: g.x, y: g.y + 10 };
    const inB = { x: g.x, y: g.y + 30 };
    const out = { x: g.x + (g.kind === "NOT" ? 70 : g.kind === "AND" || g.kind === "NAND" ? 70 : 70), y: g.y + 20 };
    points[`${g.id}:a`] = inA;
    points[`${g.id}:b`] = inB;
    points[`${g.id}:out`] = out;
  });

  function resolve(id: string, port?: "a" | "b"): { x: number; y: number } | null {
    if (port) return points[`${id}:${port}`] ?? null;
    if (points[`${id}:out`]) return points[`${id}:out`];
    return points[id] ?? null;
  }

  return (
    <figure className="my-5 rounded-xl border border-border bg-surface p-3 overflow-x-auto">
      {data.title && (
        <figcaption className="mb-2 text-sm font-medium text-foreground">{data.title}</figcaption>
      )}
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto max-w-full text-foreground"
        role="img"
        aria-label={data.description ?? data.title ?? "Logic circuit diagram"}
      >
        <title>{data.title ?? "Logic circuit"}</title>
        {data.description && <desc>{data.description}</desc>}
        {/* Wires */}
        {data.wires.map((w, i) => {
          const from = resolve(w.from);
          const to = resolve(w.to, w.toPort);
          if (!from || !to) return null;
          const midX = (from.x + to.x) / 2;
          return (
            <path
              key={i}
              d={`M ${from.x} ${from.y} L ${midX} ${from.y} L ${midX} ${to.y} L ${to.x} ${to.y}`}
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
              className="text-primary"
            />
          );
        })}
        {/* Inputs */}
        {data.inputs.map((i) => (
          <g key={i.id}>
            <circle cx={i.x + 15} cy={i.y} r="4" className="fill-primary" />
            <text x={i.x} y={i.y + 4} textAnchor="end" className="fill-current text-[11px] font-medium">
              {i.label}
            </text>
          </g>
        ))}
        {/* Outputs */}
        {data.outputs.map((o) => (
          <g key={o.id}>
            <circle cx={o.x} cy={o.y} r="4" className="fill-accent" />
            <text x={o.x + 10} y={o.y + 4} className="fill-current text-[11px] font-medium">
              {o.label}
            </text>
          </g>
        ))}
        {/* Gates */}
        {data.gates.map((g) => (
          <GateAt key={g.id} x={g.x} y={g.y} kind={g.kind} label={g.label} />
        ))}
      </svg>
      {data.description && (
        <div className="mt-2 text-center text-xs text-muted-fg">{data.description}</div>
      )}
    </figure>
  );
}
