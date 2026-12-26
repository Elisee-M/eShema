export function HeroComposition() {
  return (
    <figure className="relative border border-line bg-paper">
      <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[5/6] lg:aspect-[4/5]">
        <svg
          viewBox="0 0 560 680"
          fill="none"
          aria-hidden="true"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Construction grid */}
          <g stroke="#E5E3DC" strokeWidth="1">
            {[80, 160, 240, 320, 400, 480].map((x) => (
              <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="680" />
            ))}
            {[80, 160, 240, 320, 400, 480, 560, 640].map((y) => (
              <line key={`h-${y}`} x1="0" y1={y} x2="560" y2={y} />
            ))}
          </g>

          {/* Concentric engineered arcs derived from the lowercase e */}
          <g stroke="#111820" strokeWidth="1.25">
            <circle cx="288" cy="320" r="232" strokeOpacity="0.16" />
            <circle cx="288" cy="320" r="176" strokeOpacity="0.24" />
            <circle cx="288" cy="320" r="120" strokeOpacity="0.35" />
          </g>

          {/* Primary structural arc — echoes the logo aperture */}
          <path
            d="M 464 320 A 176 176 0 1 0 348 478"
            stroke="#111820"
            strokeWidth="7"
            strokeLinecap="square"
          />

          {/* Datum axis and horizontal crossbar */}
          <line x1="0" y1="320" x2="560" y2="320" stroke="#111820" strokeWidth="1.5" />
          <line x1="288" y1="0" x2="288" y2="680" stroke="#111820" strokeOpacity="0.3" strokeWidth="1" />

          {/* Blue alignment element — the single accent */}
          <line x1="464" y1="320" x2="520" y2="320" stroke="#245BDB" strokeWidth="3" />
          <rect x="456" y="312" width="16" height="16" fill="#245BDB" />
          <rect x="280" y="312" width="16" height="16" fill="#111820" />

          {/* Measurement ticks */}
          <g stroke="#111820" strokeOpacity="0.45" strokeWidth="1">
            {[40, 120, 200, 280, 360, 440, 520].map((x) => (
              <line key={`tick-${x}`} x1={x} y1="0" x2={x} y2="10" />
            ))}
            {[40, 120, 200, 280, 360, 440, 520, 600].map((y) => (
              <line key={`tick-y-${y}`} x1="0" y1={y} x2="10" y2={y} />
            ))}
          </g>

          {/* Secondary geometric reference frame */}
          <rect
            x="112"
            y="144"
            width="352"
            height="352"
            stroke="#245BDB"
            strokeOpacity="0.5"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
        </svg>

        <span className="eyebrow absolute left-5 top-5 text-ink-muted">Fig. 01 / Structural Study</span>
        <span className="eyebrow absolute bottom-5 right-5 text-ink-muted">
          X 288 · Y 320
        </span>
      </div>
      <figcaption className="flex items-center justify-between border-t border-line px-5 py-3">
        <span className="eyebrow text-ink-muted">eShema / Engineering Ideas</span>
        <span className="eyebrow text-electric">001</span>
      </figcaption>
    </figure>
  );
}
