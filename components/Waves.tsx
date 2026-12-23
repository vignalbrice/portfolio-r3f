const lines = Array.from({ length: 38 }, (_, i) => {
  let d = "";
  for (let x = -20; x <= 1420; x += 40) {
    const t = x / 1400;
    const y =
      360 +
      (i - 19) * (3 + 15 * Math.sin(t * 2.6 + 0.35) ** 2) +
      120 * Math.sin(t * 5.2 - 0.9) +
      26 * Math.sin(t * 9 + i * 0.11);
    d += `${d ? "L" : "M"}${x} ${y.toFixed(1)}`;
  }
  return d;
});

export function Waves() {
  return (
    <svg className="waves" viewBox="0 0 1400 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {lines.map((d, i) => (
        <path key={i} d={d} className={i === 0 ? "accent" : undefined} />
      ))}
    </svg>
  );
}
