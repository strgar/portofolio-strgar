const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "square",
  "aria-hidden": true,
};

export function ArrowRight({ size = 16, width = 2.2 }) {
  return (
    <svg {...base} width={size} height={size} strokeWidth={width}>
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

export function ArrowUpRight({ size = 18, width = 2 }) {
  return (
    <svg {...base} width={size} height={size} strokeWidth={width}>
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}
