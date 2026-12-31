const T = "#0e8a73", L = "#bfeadf", W = "#fff";

export function Logo({ size = 56 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" aria-hidden>
      <rect x="18" y="1" width="20" height="54" rx="8" fill={T} />
      <rect x="1" y="18" width="54" height="20" rx="8" fill="#2aa68d" />
      <rect x="18" y="18" width="20" height="20" rx="6" fill="#8fdcc8" />
      <rect x="22" y="22" width="12" height="12" rx="5" fill="#e7f8f3" />
    </svg>
  );
}

export function Hospital() {
  return (
    <svg viewBox="0 0 56 56" width="100%" height="100%" aria-hidden>
      <rect x="24" y="3" width="8" height="22" rx="2" fill="#e0392d" />
      <rect x="17" y="10" width="22" height="8" rx="2" fill="#e0392d" />
      <rect x="5" y="25" width="46" height="26" rx="2" fill={T} />
      <rect x="15" y="21" width="26" height="30" rx="2" fill={T} />
      {[[9,29],[9,38],[41,29],[41,38],[19,26],[31,26],[19,34],[31,34]].map(([x,y],i)=>(<rect key={i} x={x} y={y} width="6" height="6" rx="1" fill={W}/>))}
      <rect x="23" y="38" width="10" height="13" rx="1" fill={W} />
    </svg>
  );
}

export function Flask() {
  return (
    <svg viewBox="0 0 56 56" width="100%" height="100%" aria-hidden>
      <path d="M21 8h14M24 8v14L9 46a4 4 0 0 0 4 6h30a4 4 0 0 0 4-6L32 22V8" fill="none" stroke={T} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17 37h22l5 9a2 2 0 0 1-2 3H14a2 2 0 0 1-2-3z" fill={L} />
      <path d="M21 8h14M24 8v14L9 46a4 4 0 0 0 4 6h30a4 4 0 0 0 4-6L32 22V8" fill="none" stroke={T} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Bed() {
  return (
    <svg viewBox="0 0 56 56" width="100%" height="100%" aria-hidden>
      <rect x="25" y="2" width="6" height="16" rx="1.5" fill={T} />
      <rect x="20" y="7" width="16" height="6" rx="1.5" fill={T} />
      <rect x="3" y="22" width="5" height="32" rx="2" fill={T} />
      <rect x="3" y="30" width="50" height="9" rx="2" fill={T} />
      <rect x="45" y="34" width="8" height="20" rx="2" fill={T} />
      <rect x="12" y="23" width="16" height="7" rx="3" fill={T} />
      <rect x="3" y="43" width="50" height="5" rx="2" fill={L} />
      <rect x="3" y="43" width="50" height="3" rx="1.5" fill={T} />
    </svg>
  );
}

export function Pill() {
  return (
    <svg viewBox="0 0 56 56" width="100%" height="100%" aria-hidden>
      <g transform="rotate(-45 28 28)">
        <rect x="3" y="14" width="50" height="28" rx="14" fill={T} />
        <path d="M28 14h11a14 14 0 0 1 0 28H28z" fill={L} />
        <rect x="3" y="14" width="50" height="28" rx="14" fill="none" stroke={T} strokeWidth="3" />
        <rect x="9" y="19" width="14" height="4" rx="2" fill="#5ec3ab" />
      </g>
    </svg>
  );
}

export function Lungs() {
  return (
    <svg viewBox="0 0 56 56" width="100%" height="100%" aria-hidden>
      <rect x="3" y="3" width="50" height="50" rx="4" fill={T} />
      <rect x="6" y="6" width="44" height="44" rx="2" fill="none" stroke="#7fd0bb" strokeWidth="1.5" />
      <path d="M26 12v13M30 12v13M26 25c-4 2-6 6-8 9-2 4-3 9-1 11 3 2 9 0 10-4zM30 25c4 2 6 6 8 9 2 4 3 9 1 11-3 2-9 0-10-4z" fill="none" stroke={W} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20 22c-4 3-7 8-8 14 0 4 2 6 5 6" fill="none" stroke={L} strokeWidth="2" strokeLinecap="round" />
      <path d="M36 22c4 3 7 8 8 14 0 4-2 6-5 6" fill="none" stroke={L} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Clinic() {
  return (
    <svg viewBox="0 0 56 56" width="100%" height="100%" aria-hidden>
      <rect x="6" y="4" width="44" height="48" rx="6" fill="#fff" stroke={T} strokeWidth="4" />
      <rect x="24" y="12" width="8" height="18" rx="1.5" fill={T} />
      <rect x="19" y="17" width="18" height="8" rx="1.5" fill={T} />
      <rect x="15" y="34" width="26" height="4" rx="2" fill={T} />
      <rect x="15" y="42" width="18" height="4" rx="2" fill={L} />
    </svg>
  );
}
