/** Simple line icons for MINI / SEDAN / SUV (like the reference site's fleet icons) */
export function CarIcon({ kind, className }: { kind: "mini" | "sedan" | "suv"; className?: string }) {
  const body = {
    mini: "M8 30 V22 Q9 18 14 17 L24 16 L32 9 Q34 7 38 7 L58 7 Q63 7 66 11 L72 18 Q76 19 76 23 V30",
    sedan: "M4 30 V23 Q5 19 11 18 L26 16 L36 9 Q39 7 43 7 L61 7 Q65 7 68 10 L76 16 L88 18 Q93 19 93 24 V30",
    suv: "M5 30 V20 Q6 16 12 15 L22 14 L30 6 Q32 4 36 4 L80 4 Q85 4 86 9 L88 15 Q93 16 93 21 V30",
  }[kind];
  const wheels = { mini: [20, 62], sedan: [22, 76], suv: [22, 76] }[kind];
  return (
    <svg viewBox="0 0 98 40" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" className={className} aria-hidden>
      <path d={body} />
      <path d={`M2 30 H${wheels[0] - 8} M${wheels[0] + 8} 30 H${wheels[1] - 8} M${wheels[1] + 8} 30 H96`} />
      {wheels.map((x) => <circle key={x} cx={x} cy="31" r="6" />)}
    </svg>
  );
}
