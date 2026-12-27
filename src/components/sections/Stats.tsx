import { useEffect, useState } from "react";

/* Update these as the club grows. */
const STATS = [
  { value: 9, label: "Events Organized & Coordinated" },
  { value: 500, label: "Participants" },
];

export function Stats() {
  const [progress, setProgress] = useState(0);

  /* Count up once when the page opens. */
  useEffect(() => {
    let frame = 0;
    const start = performance.now() + 500;
    const tick = (now: number) => {
      const t = Math.min(Math.max((now - start) / 1400, 0), 1);
      setProgress(1 - (1 - t) ** 3);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <dl className="stats">
      {STATS.map(({ value, label }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{Math.round(value * progress)}+</dd>
        </div>
      ))}
    </dl>
  );
}
