import logo from "../../assets/branding/logo.png";
import { Link } from "react-router";
import { ArrowUpRight, Sparkles, Users, Code2, Laptop, Layers } from "lucide-react";
import { Container } from "../common/Container";
import { Button } from "../common/Button";
import { createCircuit } from "./circuit";
import { BrandFrame } from "./BrandFrame";
import { Stats } from "./Stats";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";

/*
 * Two 3D rings around the logo, in a 100 x 90 box that matches the scene.
 * radius = size, tilt = lean away from the viewer, roll = rotation on screen,
 * period = seconds per turn (negative turns the other way).
 */
const ORBITS = [
  { words: ["LEARN", "CONNECT"], radius: 54, tilt: 67, roll: -26, period: 22 },
  { words: ["INNOVATE", "BUILD"], radius: 66, tilt: 63, roll: 28, period: -30 },
];

const PILLARS = [
  { icon: Laptop, label: "Workshops & Trainings" },
  { icon: Code2, label: "Hackathons & Competitions" },
  { icon: Users, label: "Student Network" },
  { icon: Layers, label: "Projects & Products" },
];

/* Stagger helper for the entrance animation. */
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

const PERSPECTIVE = 260;

/* A point on a tilted ring, projected to the screen. z > 0 is in front. */
function ringPoint(orbit: (typeof ORBITS)[number], angle: number, time: number) {
  const tilt = ((orbit.tilt + Math.sin(time * 0.35 + orbit.radius) * 6) * Math.PI) / 180;
  const roll = ((orbit.roll + Math.sin(time * 0.22 + orbit.radius) * 10) * Math.PI) / 180;
  const x = Math.cos(angle) * orbit.radius;
  const flat = Math.sin(angle) * orbit.radius;
  const y = flat * Math.cos(tilt);
  const z = flat * Math.sin(tilt);
  const scale = PERSPECTIVE / (PERSPECTIVE - z);

  return {
    x: 50 + (x * Math.cos(roll) - y * Math.sin(roll)) * scale,
    y: 45 + (x * Math.sin(roll) + y * Math.cos(roll)) * scale,
    z,
    depth: (z / orbit.radius + 1) / 2,
  };
}

/* Splits a ring into its back half and front half, so the logo sits between them. */
function ringPaths(orbit: (typeof ORBITS)[number], time: number) {
  const paths = ["", ""];
  let previous = ringPoint(orbit, 0, time);

  for (let step = 1; step <= 120; step++) {
    const next = ringPoint(orbit, (step / 120) * Math.PI * 2, time);
    const side = previous.z + next.z > 0 ? 1 : 0;
    paths[side] += `M${previous.x.toFixed(2)} ${previous.y.toFixed(2)}L${next.x.toFixed(2)} ${next.y.toFixed(2)}`;
    previous = next;
  }

  return paths;
}

export default function Hero() {
  const [isFocused, setIsFocused] = useState(false);
  const [scrollStage, setScrollStage] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wordRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const focusedRef = useRef(false);

  /* One animation loop drives both rings, the words and the circuit. */
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    const scene = sceneRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !section || !scene || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let last = performance.now();
    let time = 0;
    let turned = 0;
    let speed = 1;

    const drawCircuit = createCircuit();

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = section.clientWidth * ratio;
      canvas.height = section.clientHeight * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.lineJoin = "round";
    };
    const resizer = new ResizeObserver(resize);
    resizer.observe(section);
    resize();

    const drawOrbits = () => {
      ORBITS.forEach((orbit, ring) => {
        ringPaths(orbit, time).forEach((d, side) => {
          pathRefs.current[ring * 2 + side]?.setAttribute("d", d);
        });

        orbit.words.forEach((_, index) => {
          const node = wordRefs.current[ring * 2 + index];
          if (!node) return;
          const angle = (turned / orbit.period + index / 2 + ring * 0.25) * Math.PI * 2;
          const { x, y, z, depth } = ringPoint(orbit, angle, time);
          node.style.left = `${x}%`;
          node.style.top = `${(y / 90) * 100}%`;
          node.style.transform = `translate(-50%, -50%) scale(${0.78 + depth * 0.34})`;
          node.style.opacity = String(0.6 + depth * 0.4);
          node.style.zIndex = z > 0 ? "8" : "4";
        });
      });
    };

    const tick = (now: number) => {
      const seconds = Math.min((now - last) / 1000, 0.05);
      last = now;
      const focused = focusedRef.current;

      // The rings slow down while hovered, so the words are easy to read.
      speed += ((focused ? 0.35 : 1) - speed) * Math.min(seconds * 4, 1);
      time += seconds * speed;
      turned += seconds * speed;
      drawOrbits();

      const box = section.getBoundingClientRect();
      const logoBox = scene.getBoundingClientRect();
      const origin = {
        x: logoBox.left - box.left + logoBox.width / 2,
        y: logoBox.top - box.top + logoBox.height * 0.5 - (focused ? 14 : 0),
      };
      drawCircuit(ctx, now, focused, origin, logoBox.width, box.width, box.height);

      frame = requestAnimationFrame(tick);
    };

    if (still) drawOrbits();
    else frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
    };
  }, []);

  /* Scroll or swipe over the visible hero moves the two cards. */
  useEffect(() => {
    let locked = false;
    let touchStartY = 0;
    let visible = true;
    let unlockTimer: ReturnType<typeof setTimeout> | undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio > 0.5;
      },
      { threshold: [0, 0.5, 1] },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);

    const advanceStage = (direction: number) => {
      if (locked || !visible) return;

      locked = true;
      setScrollStage((current) => (current + direction + 4) % 4);

      unlockTimer = setTimeout(() => {
        locked = false;
      }, 850);
    };

    const handleWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) < 20) return;
      advanceStage(event.deltaY > 0 ? 1 : -1);
    };

    const handleTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0].clientY;
    };

    const handleTouchEnd = (event: TouchEvent) => {
      const difference = touchStartY - event.changedTouches[0].clientY;
      if (Math.abs(difference) > 45) advanceStage(difference > 0 ? 1 : -1);
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
      if (unlockTimer) clearTimeout(unlockTimer);
    };
  }, []);

  /* Tilt is written straight to CSS variables, so React does not re-render. */
  const setTilt = (x: number, y: number) => {
    sceneRef.current?.style.setProperty("--px", x.toFixed(3));
    sceneRef.current?.style.setProperty("--py", y.toFixed(3));
  };

  const setFocus = (value: boolean) => {
    focusedRef.current = value;
    setIsFocused(value);
    if (!value) setTilt(0, 0);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    setTilt(
      ((event.clientX - rect.left) / rect.width - 0.5) * 2,
      ((event.clientY - rect.top) / rect.height - 0.5) * 2,
    );
  };

  return (
    <section
      ref={sectionRef}
      className="hero-section relative isolate overflow-hidden bg-mint-50"
    >
      {/* Background decoration */}
      <div className="hero-glow hero-glow-top" />
      <div className="hero-glow hero-glow-bottom" />
      <div className="hero-grid" aria-hidden="true" />

      <BrandFrame />

      {/* The hover circuit is drawn here */}
      <canvas ref={canvasRef} className="hero-wave-field" aria-hidden="true" />

      <Container className="relative z-10">
        <div className="hero-layout grid items-center gap-16 lg:grid-cols-2">
          {/* Left: Hero content */}
          <div className="max-w-2xl">
            <div className="rise" style={delay(0)}>
              <div className="hero-badge inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/70 px-4 py-2 text-sm font-semibold text-emerald-800 shadow-soft">
                <Sparkles size={16} />
                A community built for curious minds
              </div>
            </div>

            <h1 className="hero-title mt-6 font-display font-extrabold text-forest-900">
              <span className="rise block" style={delay(90)}>Level Up</span>
              <span className="rise block" style={delay(180)}>Like</span>
              <span className="rise block" style={delay(270)}>
                <span className="hero-accent-wrap">
                  <span className="hero-title-accent">Never Before!</span>
                  <svg className="hero-swoosh" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
                    <path pathLength={1} d="M4 19C80 7 190 4 296 11" />
                  </svg>
                </span>
              </span>
            </h1>

            <p className="rise mt-6 max-w-xl text-base text-muted sm:text-lg" style={delay(380)}>
              We Bring Curious Minds, Amazing Personalities, and Brilliant People Together
              To Learn the Tech Trends, To Connect with Like-Minded Individuals,
              To Innovate Lives, and To Build Excellent Personalities!
            </p>

            <div className="rise mt-8 flex flex-wrap gap-4" style={delay(470)}>
              <Link to="/events" className="hero-cta">
                <Button size="lg">
                  Explore Events
                  <ArrowUpRight size={19} className="hero-cta-arrow" />
                </Button>
              </Link>

              <Link to="/contact" className="hero-cta">
                <Button variant="outline" size="lg">
                  Contact Us
                </Button>
              </Link>
            </div>

            <div className="rise mt-8 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4" style={delay(560)}>
              {PILLARS.map(({ icon: Icon, label }) => (
                <div key={label} className="hero-pillar">
                  <Icon size={26} />
                  {label}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Layered glass prism */}
          <div className="rise lg:self-start" style={delay(250)}>
            <div ref={sceneRef} className={`prism-scene ${isFocused ? "is-focused" : ""}`}>
              <div className="prism-ambient" />
              <div className="prism-shadow" />

              <div className="prism-float">
                <div className="prism-layer prism-back" />
                <div className="prism-layer prism-middle" />
                <div className="prism-front">
                  <div className="prism-edge-light" />
                </div>

                {/* Back halves of the rings, then the logo, then the front halves */}
                {[0, 1].map((side) => (
                  <svg
                    key={side}
                    className={`orbit-rings ${side ? "orbit-front" : "orbit-back"}`}
                    viewBox="0 0 100 90"
                    aria-hidden="true"
                  >
                    {ORBITS.map((orbit, ring) => (
                      <path
                        key={orbit.radius}
                        ref={(node) => {
                          pathRefs.current[ring * 2 + side] = node;
                        }}
                        className="orbit-ring"
                        d={ringPaths(orbit, 0)[side]}
                      />
                    ))}
                  </svg>
                ))}

                <img src={logo} alt="PsycTech Club logo" className="prism-logo" draggable={false} />
                <div className="prism-shine-overlay" aria-hidden="true" />

                {ORBITS.flatMap((orbit) => orbit.words).map((word, index) => (
                  <div
                    key={word}
                    ref={(node) => {
                      wordRefs.current[index] = node;
                    }}
                    className="word-orbit-anchor"
                  >
                    {word}
                  </div>
                ))}
              </div>

              {/* Hover area over the logo glass */}
              <div
                className="prism-hit"
                onPointerMove={handlePointerMove}
                onPointerEnter={() => setFocus(true)}
                onPointerLeave={() => setFocus(false)}
                onPointerCancel={() => setFocus(false)}
              />

              {/* The two cards always stay opposite each other */}
              {[
                { icon: Code2, title: "Do you have what it takes?", text: "Turn ideas into reality.", stage: scrollStage },
                { icon: Users, title: "Hop on board this epic journey!", text: "And level up like never before.", stage: (scrollStage + 2) % 4 },
              ].map(({ icon: Icon, title, text, stage }) => (
                <div key={title} className={`scroll-card position-${stage}`}>
                  <div className="prism-info-card">
                    <div className="prism-info-icon">
                      <Icon size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="prism-info-title">{title}</p>
                      <p className="prism-info-description">{text}</p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Three accent strokes, as on the club posters */}
              <svg className="prism-spark" viewBox="0 0 60 60" aria-hidden="true">
                <path d="M10 26L16 6M24 34L42 16M32 48L54 42" />
              </svg>

              <div className="prism-particle particle-one" />
              <div className="prism-particle particle-two" />
            </div>
            <Stats />
          </div>
        </div>
      </Container>
    </section>
  );
}
