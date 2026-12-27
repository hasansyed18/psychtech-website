/*
 * The glowing circuit that grows out of the logo glass on hover and retracts when the cursor leaves.
 * All sizes are fractions of the prism width, so it scales with the screen.
 */

/* Settings you can change. */
const REACH = 0.93; // how far the circuit spreads (1.2 = 20% further)
const OPEN_SECONDS = 1.1;
const CLOSE_SECONDS = 0.8;
const PULSE_SPEED = 0.55; // how fast the light travels along the lines

type Point = { x: number; y: number };
type Trace = { points: Point[]; lengths: number[]; total: number; delay: number; phase: number };

/* Half size of the glass panel. Lines start just inside its edge. */
const HALF_W = 0.37;
const HALF_H = 0.3;

function makeTrace(points: Point[], delay: number, phase: number): Trace {
  const lengths = points.slice(1).map((p, i) => Math.hypot(p.x - points[i].x, p.y - points[i].y));
  return { points, lengths, total: lengths.reduce((a, b) => a + b, 0), delay, phase };
}

/* Builds the same circuit every time: straight run, 45 degree bend, straight run. */
function buildTraces() {
  const traces: Trace[] = [];
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const sides = [
    { out: { x: 0, y: -1 }, along: { x: 1, y: 0 }, edge: HALF_H, span: HALF_W, count: 9 },
    { out: { x: 0, y: 1 }, along: { x: 1, y: 0 }, edge: HALF_H, span: HALF_W, count: 9 },
    { out: { x: -1, y: 0 }, along: { x: 0, y: 1 }, edge: HALF_W, span: HALF_H, count: 7 },
    { out: { x: 1, y: 0 }, along: { x: 0, y: 1 }, edge: HALF_W, span: HALF_H, count: 7 },
  ];

  sides.forEach(({ out, along, edge, span, count }) => {
    for (let i = 0; i < count; i++) {
      const offset = (i / (count - 1) - 0.5) * 2 * span * 0.86;
      const lean = offset < 0 ? -1 : 1; // bend away from the middle
      const at = (forward: number, sideways: number) => ({
        x: out.x * (edge + forward) + along.x * (offset + sideways * lean),
        y: out.y * (edge + forward) + along.y * (offset + sideways * lean),
      });

      const first = 0.04 + random() * 0.07;
      const bend = 0.025 + random() * 0.06;
      const last = 0.03 + random() * 0.11;

      traces.push(
        makeTrace(
          [at(-0.03, 0), at(first, 0), at(first + bend, bend), at(first + bend + last, bend)],
          random() * 0.3,
          random(),
        ),
      );

      // Some lines split into a short side branch.
      if (i % 3 === 1) {
        traces.push(
          makeTrace(
            [at(first * 0.6, 0), at(first * 0.6 + 0.035, -0.035), at(first * 0.6 + 0.11, -0.035)],
            0.35,
            random(),
          ),
        );
      }
    }
  });

  return traces;
}

/* The point at a given distance along a trace. */
function pointAt(trace: Trace, distance: number): Point {
  let left = distance;
  for (let i = 0; i < trace.lengths.length; i++) {
    if (left <= trace.lengths[i]) {
      const a = trace.points[i];
      const b = trace.points[i + 1];
      const t = left / trace.lengths[i];
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
    }
    left -= trace.lengths[i];
  }
  return trace.points[trace.points.length - 1];
}

export function createCircuit() {
  const traces = buildTraces();
  let open = 0; // 0 = hidden inside the glass, 1 = fully out
  let last = 0;

  return function draw(
    ctx: CanvasRenderingContext2D,
    now: number,
    hovering: boolean,
    origin: Point,
    unit: number,
    width: number,
    height: number,
  ) {
    const seconds = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;
    open = hovering
      ? Math.min(1, open + seconds / OPEN_SECONDS)
      : Math.max(0, open - seconds / CLOSE_SECONDS);

    ctx.clearRect(0, 0, width, height);
    if (open === 0) return;

    const glow = open * open;
    const zoom = (0.88 + 0.12 * (1 - (1 - open) ** 3)) * REACH;
    const place = (p: Point) => ({ x: origin.x + p.x * unit * zoom, y: origin.y + p.y * unit * zoom });

    // Soft light behind the glass.
    const halo = ctx.createRadialGradient(origin.x, origin.y, unit * 0.2, origin.x, origin.y, unit * 0.75 * zoom);
    halo.addColorStop(0, `rgba(52, 230, 140, ${0.34 * glow})`);
    halo.addColorStop(1, "rgba(52, 230, 140, 0)");
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, width, height);

    const line = (points: Point[], size: number, style: string) => {
      ctx.beginPath();
      points.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      ctx.lineWidth = size;
      ctx.strokeStyle = style;
      ctx.stroke();
    };

    const dot = (p: Point, radius: number, style: string) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = style;
      ctx.fill();
    };

    traces.forEach((trace) => {
      const grown = Math.min(1, Math.max(0, (open - trace.delay) / (1 - trace.delay)));
      if (grown === 0) return;

      const length = trace.total * (1 - (1 - grown) ** 2);
      const visible = [place(trace.points[0])];
      let walked = 0;
      for (let i = 0; i < trace.lengths.length && walked + trace.lengths[i] < length; i++) {
        walked += trace.lengths[i];
        visible.push(place(trace.points[i + 1]));
      }
      const tip = place(pointAt(trace, length));
      visible.push(tip);

      // Three layers make the glow: wide and faint, then narrow and solid, then a bright core.
      line(visible, 9, `rgba(46, 230, 135, ${0.14 * glow})`);
      line(visible, 2.6, `rgba(10, 140, 90, ${0.9 * open})`);
      line(visible, 1, `rgba(150, 255, 195, ${glow})`);

      // Solder pad at the tip.
      dot(tip, 8, `rgba(46, 230, 135, ${0.25 * glow})`);
      dot(tip, 3.8, `rgba(10, 140, 90, ${open})`);
      dot(tip, 1.6, `rgba(225, 255, 238, ${open})`);

      // Pulse of light travelling outwards.
      const head = ((now / 1000) * PULSE_SPEED + trace.phase) % 1;
      for (let tail = 0; tail < 7; tail++) {
        const distance = head * trace.total - tail * 0.007;
        if (distance < 0 || distance > length) continue;
        const spot = place(pointAt(trace, distance));
        if (tail === 0) dot(spot, 7, `rgba(80, 255, 150, ${0.35 * glow})`);
        dot(spot, 3 - tail * 0.32, `rgba(120, 255, 165, ${glow * (1 - tail / 7)})`);
      }
    });
  };
}
