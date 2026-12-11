// Original vector scenery: sunset sun, palms and a skyline. No external assets.

export function Palm({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      className={className}
      viewBox="0 0 300 520"
      preserveAspectRatio="xMidYMax meet"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden="true"
    >
      <g fill="currentColor">
        <path d="M150 520 C 156 420, 168 330, 160 230 C 158 205, 150 180, 146 160 L 156 158 C 166 182, 174 210, 176 236 C 182 330, 172 430, 170 520 Z" />
        <path d="M151 162 C 120 120, 70 110, 10 140 C 60 118, 110 126, 146 168 Z" />
        <path d="M151 162 C 110 150, 60 170, 20 230 C 70 180, 112 168, 148 172 Z" />
        <path d="M152 160 C 140 110, 110 70, 50 50 C 110 82, 136 118, 150 166 Z" />
        <path d="M154 160 C 170 105, 210 70, 270 64 C 216 86, 182 118, 158 166 Z" />
        <path d="M155 162 C 200 130, 250 132, 296 170 C 248 146, 204 148, 158 170 Z" />
        <path d="M155 164 C 196 168, 236 196, 262 252 C 228 206, 196 186, 156 174 Z" />
        <path d="M152 160 C 150 120, 156 80, 176 30 C 166 84, 162 122, 158 164 Z" />
        <circle cx="150" cy="172" r="7" />
        <circle cx="162" cy="176" r="6" />
      </g>
    </svg>
  );
}

export function Skyline({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g fill="currentColor">
        <path d="M0 320 V230 h40 v-30 h30 v40 h26 v-70 h44 v60 h20 v-110 h18 v-20 h10 v20 h18 v130 h30 v-50 h36 v70 h24 v-150 l20 -24 l20 24 v150 h22 v-90 h40 v100 h18 v-60 h30 v-40 h12 v40 h20 v80 h26 v-180 h16 v-30 h8 v30 h16 v190 h28 v-70 h34 v90 h30 v-120 h46 v110 h18 v-60 h26 v-90 h20 v-26 h6 v26 h20 v150 h30 v-40 h40 v60 h24 v-140 l30 -30 l30 30 v130 h20 v-60 h36 v90 h22 v-110 h40 v120 h26 v-70 h30 v-40 h16 v40 h22 v90 h28 v-60 h40 v80 h30 V320 Z" />
      </g>
      <g fill="#ffd36e" opacity="0.55">
        {Array.from({ length: 70 }).map((_, i) => {
          const x = (i * 97) % 1420 + 10;
          const y = 200 + ((i * 53) % 100);
          return <rect key={i} x={x} y={y} width="4" height="6" />;
        })}
      </g>
    </svg>
  );
}

export function Sun({ className = "" }: { className?: string }) {
  return <div className={`sun ${className}`} aria-hidden="true" />;
}

export function Stars({ count = 5, filled = 5, className = "" }: { count?: number; filled?: number; className?: string }) {
  return (
    <div className={`stars ${className}`} aria-label={`${filled} of ${count} stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className={i < filled ? "star is-on" : "star"} aria-hidden="true">
          <path d="M12 2.5l2.9 6.2 6.6.7-4.9 4.5 1.4 6.6L12 17.2 6 20.5l1.4-6.6L2.5 9.4l6.6-.7z" />
        </svg>
      ))}
    </div>
  );
}
