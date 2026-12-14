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

/** Skyscraper silhouettes for one layer of the city. Fixed seed, so the server and browser draw the same city. */
function towerPaths(seed: number, minH: number, maxH: number, valley: number) {
  let s = seed;
  const rand = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const r = Math.round;
  let body = "";
  let trim = "";
  for (let x = -30; x < 1470; ) {
    const w = 38 + r(rand() * 56);
    const u = (x + w / 2) / 1440;
    const dip = 1 - valley * Math.exp(-(((u - 0.5) / 0.2) ** 2)); // lower in the middle, behind the title
    const h = r((minH + (maxH - minH) * rand()) * dip);
    const top = 600 - h;
    const kind = rand();
    if (kind < 0.3) {
      body += `M${x} 600V${top}H${x + w}V600Z`;
    } else {
      // set-back crown, sometimes with a needle on top
      const inset = r(w * 0.22);
      const step = top + r(h * 0.14);
      body += `M${x} 600V${step}H${x + inset}V${top}H${x + w - inset}V${step}H${x + w}V600Z`;
      if (kind > 0.62) {
        const c = r(x + w / 2);
        body += `M${c - 3} ${top}V${top - r(30 + rand() * 50)}H${c + 3}V${top}Z`;
      }
    }
    if (w > 50) {
      for (let k = 1; k <= 2; k++) {
        const sx = x + r((w * k) / 3) - 2;
        trim += `M${sx} ${top + 24}H${sx + 4}V600H${sx}Z`;
      }
    }
    x += w + r(rand() * 12) - 4;
  }
  return { body, trim };
}

const FAR_TOWERS = towerPaths(11, 220, 480, 0.1);
const NEAR_TOWERS = towerPaths(29, 130, 440, 0.45);

const TOWER_TONES = {
  teal: { far: "#11728a", farOpacity: 0.8, near: "#043753", trim: "#0b5674", trimOpacity: 0.7 },
  night: { far: "#2b1a66", farOpacity: 0.9, near: "#070a1f", trim: "#2f6bff", trimOpacity: 0.35 },
};

/** Comic-poster city: a hazy back row and a dark front row of skyscrapers. */
export function Towers({ className = "", tone = "teal" }: { className?: string; tone?: keyof typeof TOWER_TONES }) {
  const c = TOWER_TONES[tone];
  return (
    <svg className={className} viewBox="0 0 1440 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d={FAR_TOWERS.body} fill={c.far} opacity={c.farOpacity} />
      <path d={NEAR_TOWERS.body} fill={c.near} />
      <path d={NEAR_TOWERS.trim} fill={c.trim} opacity={c.trimOpacity} />
    </svg>
  );
}

/** Spider-web path: spokes plus rings that sag between them. Centre at 0,0, radius 100. */
function webPath(spokes: number, rings: number) {
  const f = (n: number) => n.toFixed(1);
  const pt = (r: number, i: number) => {
    const a = (i / spokes) * Math.PI * 2;
    return [r * Math.cos(a), r * Math.sin(a)];
  };
  let d = "";
  for (let i = 0; i < spokes; i++) {
    const [x, y] = pt(100, i);
    d += `M0 0L${f(x)} ${f(y)}`;
  }
  for (let k = 1; k <= rings; k++) {
    const r = 100 * (k / rings) ** 1.15; // rings tighter near the centre
    const [x0, y0] = pt(r, 0);
    d += `M${f(x0)} ${f(y0)}`;
    for (let i = 0; i < spokes; i++) {
      const [cx, cy] = pt(r * 0.82, i + 0.5);
      const [x, y] = pt(r, i + 1);
      d += `Q${f(cx)} ${f(cy)} ${f(x)} ${f(y)}`;
    }
  }
  return d;
}
const WEB = webPath(14, 8);

export function Web({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="-100 -100 200 200" aria-hidden="true">
      <path
        d={WEB}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** A small cartoon spider (its thread is drawn by CSS above it). */
export function Spider({ className = "" }: { className?: string }) {
  const legs = ["M25 24Q14 12 8 18", "M24 28Q12 22 5 30", "M24 34Q12 36 7 44", "M25 38Q16 46 12 54"];
  return (
    <svg className={className} viewBox="0 0 60 60" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
        {legs.map((d) => (
          <path key={d} d={d} />
        ))}
        <g transform="translate(60 0) scale(-1 1)">
          {legs.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </g>
      <ellipse cx="30" cy="36" rx="7.5" ry="9.5" fill="currentColor" />
      <circle cx="30" cy="24" r="5.5" fill="currentColor" />
      <circle cx="28" cy="23" r="1.3" fill="#fff" />
      <circle cx="32" cy="23" r="1.3" fill="#fff" />
    </svg>
  );
}

// Editor lines as [indent, token widths in %]. Fixed, so the server and browser draw the same screen.
const CODE_ROWS: [number, number[]][] = [
  [0, [18, 26, 8]],
  [1, [14, 30]],
  [1, [10, 22, 16]],
  [2, [26, 12]],
  [2, [16, 20, 10]],
  [1, [8]],
  [0, []],
  [0, [22, 14, 18]],
  [1, [12, 34]],
  [2, [20, 16]],
  [2, [30]],
  [1, [10, 12]],
  [0, [8]],
  [0, []],
  [0, [14, 28]],
  [1, [24, 10, 14]],
  [1, [18]],
  [0, [6]],
];

/** A code editor's text, drawn as coloured syntax bars (too small to read anyway on monitors). */
export function CodeLines({ className = "", rows = CODE_ROWS.length }: { className?: string; rows?: number }) {
  return (
    <div className={`code-lines ${className}`} aria-hidden="true">
      {CODE_ROWS.slice(0, rows).map(([indent, parts], i) => (
        <div key={i} className="code-lines__row" style={{ paddingLeft: `${indent * 7}%` }}>
          {parts.map((w, j) => (
            <i key={j} className={`code-lines__tok code-lines__tok--${(i * 3 + j) % 5}`} style={{ width: `${w}%` }} />
          ))}
        </div>
      ))}
    </div>
  );
}

/** Neon "</>" tube sign. Colour comes from `currentColor`; the glow is CSS. */
export function NeonCode({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 120" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M58 22 L18 60 L58 98" />
        <path d="M118 14 L84 106" />
        <path d="M142 22 L182 60 L142 98" />
      </g>
    </svg>
  );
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
