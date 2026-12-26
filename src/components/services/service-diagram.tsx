import type { ServiceDiagram as DiagramVariant } from "@/content/services";

type Props = {
  variant: DiagramVariant;
  className?: string;
};

const stroke = "#F5F4F0";
const muted = "#9BA5B1";
const accent = "#245BDB";

export function ServiceDiagram({ variant, className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 400 280"
      fill="none"
      aria-hidden="true"
      className={`h-full w-full ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="400" height="280" fill="#111820" />
      <g stroke="#283440" strokeWidth="1">
        {[50, 100, 150, 200, 250, 300, 350].map((x) => (
          <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="280" />
        ))}
        {[40, 80, 120, 160, 200, 240].map((y) => (
          <line key={`h-${y}`} x1="0" y1={y} x2="400" y2={y} />
        ))}
      </g>
      {variant === "structure" && <Structure />}
      {variant === "lattice" && <Lattice />}
      {variant === "rings" && <Rings />}
      {variant === "layers" && <Layers />}
    </svg>
  );
}

function Structure() {
  return (
    <g>
      <rect x="70" y="60" width="260" height="160" stroke={stroke} strokeWidth="1.5" />
      <line x1="70" y1="120" x2="330" y2="120" stroke={stroke} strokeWidth="1.5" />
      <line x1="156" y1="120" x2="156" y2="220" stroke={muted} strokeWidth="1.2" />
      <line x1="243" y1="120" x2="243" y2="220" stroke={muted} strokeWidth="1.2" />
      <rect x="70" y="60" width="86" height="60" stroke={accent} strokeWidth="2" />
      <rect x="256" y="120" width="74" height="100" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.5" />
      <path d="M70 40H330" stroke={muted} strokeWidth="1" />
      <path d="M70 35V45M330 35V45" stroke={muted} strokeWidth="1" />
      <text x="70" y="30" fill={muted} fontFamily="monospace" fontSize="10" letterSpacing="1.6">
        SYSTEM / ARCHITECTURE
      </text>
    </g>
  );
}

function Lattice() {
  const points = [
    [90, 80],
    [175, 62],
    [265, 86],
    [325, 60],
    [110, 170],
    [200, 150],
    [290, 180],
    [145, 225],
    [245, 235],
  ];
  const links: Array<[number, number]> = [
    [0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 6],
    [4, 5], [5, 6], [4, 7], [5, 7], [5, 8], [6, 8],
  ];
  return (
    <g>
      {links.map(([a, b], i) => (
        <line
          key={`${a}-${b}`}
          x1={points[a][0]}
          y1={points[a][1]}
          x2={points[b][0]}
          y2={points[b][1]}
          stroke={(a === 1 && b === 5) || (a === 5 && b === 6) ? accent : muted}
          strokeWidth={(a === 1 && b === 5) || (a === 5 && b === 6) ? 2 : 1}
          strokeOpacity={i % 2 === 0 ? 0.9 : 0.55}
        />
      ))}
      {points.map(([x, y], i) => (
        <rect
          key={`p-${i}`}
          x={x - 4}
          y={y - 4}
          width="8"
          height="8"
          fill={i === 5 ? accent : stroke}
        />
      ))}
      <text x="40" y="30" fill={muted} fontFamily="monospace" fontSize="10" letterSpacing="1.6">
        MODEL / INFERENCE
      </text>
    </g>
  );
}

function Rings() {
  return (
    <g>
      <circle cx="200" cy="145" r="100" stroke={muted} strokeWidth="1" strokeDasharray="3 5" />
      <circle cx="200" cy="145" r="70" stroke={stroke} strokeWidth="1.3" />
      <circle cx="200" cy="145" r="38" stroke={stroke} strokeWidth="1.3" />
      <line x1="60" y1="145" x2="340" y2="145" stroke={muted} strokeWidth="1" />
      <line x1="200" y1="25" x2="200" y2="260" stroke={muted} strokeWidth="1" />
      <rect x="194" y="139" width="12" height="12" fill={accent} />
      <circle cx="270" cy="145" r="5" fill={accent} />
      <circle cx="200" cy="75" r="4" fill={stroke} />
      <text x="40" y="30" fill={muted} fontFamily="monospace" fontSize="10" letterSpacing="1.6">
        DEVICE / TELEMETRY
      </text>
    </g>
  );
}

function Layers() {
  return (
    <g>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${i * 14}, ${180 - i * 34})`}>
          <path
            d="M90 0L200 -34L310 0L200 34Z"
            stroke={i === 3 ? accent : stroke}
            strokeWidth={i === 3 ? 2 : 1.2}
            fill={i === 3 ? accent : "none"}
            fillOpacity={i === 3 ? 0.14 : 0}
          />
        </g>
      ))}
      <line x1="62" y1="240" x2="62" y2="52" stroke={muted} strokeWidth="1" />
      <path d="M57 57L62 47L67 57" stroke={accent} strokeWidth="1.5" />
      <text x="40" y="30" fill={muted} fontFamily="monospace" fontSize="10" letterSpacing="1.6">
        ROADMAP / MODERNISATION
      </text>
    </g>
  );
}
