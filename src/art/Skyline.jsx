// The last mile: a nuclear plant, the grid, a dam and a pipeline, running without AI.
// Unverified models fall toward them and stop at the line.
const TOWERS = [115, 250];
const PYLONS = [480, 640, 800];
const DROPS = [80, 300, 470, 640, 820];
const WIRES = [
  'M392 262Q420 238 434 180', 'M392 280Q430 262 444 205',
  'M526 180Q560 204 594 180', 'M516 205Q560 230 604 205',
  'M686 180Q720 204 754 180', 'M676 205Q720 230 764 205',
];
const LABELS = [[200, 'Nuclear plant'], [600, 'Grid'], [960, 'Dam'], [1131, 'Pipeline']];

const tower = x =>
  `M${x - 62} 310C${x - 40} 250 ${x - 22} 200 ${x - 38} 140H${x + 38}C${x + 22} 200 ${x + 40} 250 ${x + 62} 310Z`;
const shade = x => `M${x} 140H${x + 38}C${x + 22} 200 ${x + 40} 250 ${x + 62} 310H${x}Z`;
const pylon = x =>
  `M${x - 34} 310L${x - 9} 160H${x + 9}L${x + 34} 310M${x - 28} 270L${x + 22} 230M${x + 28} 270L${x - 22} 230` +
  `M${x - 20} 220L${x + 14} 185M${x + 20} 220L${x - 14} 185M${x - 46} 180H${x + 46}M${x - 36} 205H${x + 36}M${x - 9} 160L${x} 142L${x + 9} 160`;

export function Skyline() {
  return (
    <svg className="skyline" viewBox="0 0 1200 360" role="img"
      aria-label="A nuclear plant, power grid, dam and pipeline. Unverified AI models fall toward them and stop at a red line above.">
      <rect x="0" y="310" width="1200" height="50" fill="var(--brand-tint)" />
      <line x1="0" y1="96" x2="1200" y2="96" className="gate" />
      <text x="1192" y="80" textAnchor="end" className="warn">unverified models stop here</text>
      {DROPS.map((x, i) => (
        <g key={x} style={{animationDelay: `-${(i * 0.64).toFixed(2)}s`}} className="dropset">
          <circle cx={x} cy="14" r="6" className="drop" style={{animationDelay: 'inherit'}} />
          <circle cx={x} cy="96" r="8" className="ring" style={{animationDelay: 'inherit'}} />
        </g>
      ))}
      {TOWERS.map((x, t) => (
        <g key={x}>
          {[[-12, 118, 18], [12, 108, 22], [0, 96, 26]].map(([dx, y, r], i) => (
            <circle key={i} cx={x + dx} cy={y} r={r} className="puff" style={{animationDelay: `-${t * 2 + i * 2}s`}} />
          ))}
          <path className="st" d={tower(x)} />
          <path className="sh" d={shade(x)} />
          <ellipse cx={x} cy="140" rx="38" ry="6" className="lip" />
        </g>
      ))}
      <path className="st" d="M318 250h74v60h-74z" />
      <path className="st" d="M318 250a37 37 0 0 1 74 0z" />
      <path className="sh" d="M355 213a37 37 0 0 1 37 37v60h-37z" />
      {WIRES.map(d => <path key={d} className="wire" d={d} />)}
      {WIRES.map((d, i) => <path key={'p' + d} className="pulse" d={d} style={{animationDelay: i % 2 ? '-.7s' : '0s'}} />)}
      {PYLONS.map(x => <path key={x} className="ln" d={pylon(x)} />)}
      <rect x="858" y="168" width="74" height="142" className="water" />
      <path className="flow slow" d="M864 200h60M872 240h52M862 280h62" />
      <path className="st" d="M930 150h22l60 160h-82z" />
      <path className="sh" d="M952 150l60 160h-30z" />
      <path className="flow" d="M955 160l52 140M962 160l52 140" />
      <path className="flow thick" d="M1010 305h40" />
      <path className="ln" d="M1086 280v30M1136 280v30M1182 280v30M1124 262v-14" />
      <rect className="st" x="1062" y="262" width="138" height="18" rx="9" />
      <path className="flow sparse" d="M1070 271h126" />
      <circle cx="1124" cy="240" r="9" className="lip" />
      {LABELS.map(([x, t]) => <text key={t} x={x} y="344" textAnchor="middle">{t}</text>)}
    </svg>
  );
}
