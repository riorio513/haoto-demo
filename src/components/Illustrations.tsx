export function BrandMark({ size = 34 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      role="img"
      aria-label="葉音のロゴ"
    >
      <circle cx="20" cy="20" r="18" fill="var(--main)" />
      <path
        d="M20,28 C20,18 15,12 17,4"
        stroke="#FAF6EC"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M17,4 C10,2 5,9 6,17 C13,15 17,10 17,4 Z"
        fill="#FAF6EC"
      />
    </svg>
  );
}

export function PotIllustration({ size = 150 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      role="img"
      aria-label="植木鉢と苗のイラスト"
    >
      <ellipse cx="100" cy="178" rx="58" ry="9" fill="var(--border)" opacity="0.5" />
      <path
        d="M42,96 L158,96 L142,176 L58,176 Z"
        fill="var(--sub)"
        stroke="var(--border)"
        strokeWidth="2"
      />
      <path d="M42,96 L158,96 L153,114 L47,114 Z" fill="var(--border)" />
      <ellipse cx="100" cy="96" rx="58" ry="11" fill="var(--accent)" />
      <ellipse cx="100" cy="92" rx="48" ry="7" fill="var(--accent-strong)" />
      <path
        d="M100,92 C100,55 92,32 96,10"
        stroke="var(--accent-strong)"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M96,10 C76,2 60,16 55,38 C76,38 90,26 96,10 Z"
        fill="var(--main)"
      />
      <path
        d="M96,10 C112,-4 130,4 138,26 C118,30 104,22 96,10 Z"
        fill="var(--accent)"
      />
    </svg>
  );
}
