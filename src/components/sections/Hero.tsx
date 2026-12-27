import logo from "../../assets/branding/logo.png";
import { Link } from "react-router";
import {
  ArrowUpRight,
  Sparkles,
  Users,
  Code2,
  Lightbulb,
} from "lucide-react";
import { Container } from "../common/Container";
import { Button } from "../common/Button";
import { useEffect, useState, type PointerEvent } from "react";

export default function Hero() {
  const [isFocused, setIsFocused] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

const [scrollStage, setScrollStage] = useState(0);

useEffect(() => {
  let locked = false;
  let touchStartY = 0;
  let unlockTimer: ReturnType<typeof setTimeout>;

  const advanceStage = (direction: number) => {
    if (locked) return;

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

    if (Math.abs(difference) > 45) {
      advanceStage(difference > 0 ? 1 : -1);
    }
  };

  window.addEventListener("wheel", handleWheel, { passive: true });
  window.addEventListener("touchstart", handleTouchStart, { passive: true });
  window.addEventListener("touchend", handleTouchEnd, { passive: true });

  return () => {
    window.removeEventListener("wheel", handleWheel);
    window.removeEventListener("touchstart", handleTouchStart);
    window.removeEventListener("touchend", handleTouchEnd);
    clearTimeout(unlockTimer);
  };
}, []);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
  const rect = event.currentTarget.getBoundingClientRect();

  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;

  setPointer({
    x: (x - 0.5) * 2,
    y: (y - 0.5) * 2,
  });
};
  return (
    <section
  className={`hero-section relative isolate overflow-hidden bg-mint-50 ${
    isFocused ? "hero-is-focused" : ""
  }`}
>
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[550px] w-[550px] rounded-full bg-mint-200/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 -left-40 -z-10 h-[450px] w-[450px] rounded-full bg-emerald-100/70 blur-3xl" />


{/* Focus waves — emerge from behind the prism */}

<svg
  className="hero-tech-field"
  viewBox="0 0 1440 700"
  preserveAspectRatio="none"
  aria-hidden="true"
>
  {/* Flowing energy waves */}
  <g className="tech-waves">
    <path
      className="tech-wave wave-one"
      d="M 1050 350 C 900 200, 760 120, 580 150 S 230 240, 0 110"
    />
    <path
      className="tech-wave wave-two"
      d="M 1050 370 C 900 500, 760 610, 540 560 S 180 460, 0 650"
    />
  </g>

  {/* Circuit traces */}
  <g className="tech-circuits">
    <path d="M 1000 340 L 925 285 L 855 285 L 815 245" />
    <path d="M 1040 330 L 1110 245 L 1200 245 L 1250 195" />
    <path d="M 1045 385 L 1130 465 L 1225 465 L 1285 525" />
    <path d="M 990 400 L 900 490 L 820 490 L 775 535" />
    <path d="M 1070 350 L 1170 350 L 1235 300 L 1330 300" />

    {/* Connection nodes */}
    <circle cx="815" cy="245" r="4" />
    <circle cx="1250" cy="195" r="4" />
    <circle cx="1285" cy="525" r="4" />
    <circle cx="775" cy="535" r="4" />
    <circle cx="1330" cy="300" r="4" />
  </g>
</svg>



      <Container className="relative z-10">
        <div className="grid min-h-[680px] items-center gap-16 py-20 lg:grid-cols-2 lg:py-24">

          {/* Left: Hero content */}
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/70 px-4 py-2 text-sm font-semibold text-emerald-800 shadow-soft">
              <Sparkles size={16} />
              A community built for curious minds
            </div>

            <h1 className="font-display text-5xl font-extrabold leading-[1.12] tracking-tight text-forest-900 sm:text-6xl lg:text-7xl">
              Level Up
              <br />
              Like
              <br />
              <span className="text-emerald-600">
                Never Before!
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">
              We Bring Curious Minds, Amazing Personalities, and Brilliant People Together 
              To Learn the Tech Trends, To Connect with Like-Minded Individuals, 
              To Innovate Lives, and To Build Excellent Personalities!
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/events">
                <Button size="lg">
                  Explore Events
                  <ArrowUpRight size={19} />
                </Button>
              </Link>

              <Link to="/collaborate">
                <Button variant="outline" size="lg">
                  Collaborate With Us
                </Button>
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-emerald-100 pt-7">
              <div className="flex items-center gap-2 text-sm font-semibold text-forest-900">
                <Users size={19} className="text-emerald-600" />
                Community
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-forest-900">
                <Code2 size={19} className="text-emerald-600" />
                Innovation
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-forest-900">
                <Lightbulb size={19} className="text-emerald-600" />
                Upgrading
              </div>
            </div>
          </div>

          


{/* Right: Layered PsychTech glass prism */}
<div
  className={`prism-scene ${isFocused ? "is-focused" : ""}`}
  onPointerMove={handlePointerMove}
  onPointerEnter={() => setIsFocused(true)}
  onPointerLeave={() => {
    setIsFocused(false);
    setPointer({ x: 0, y: 0 });
  }}
>
  {/* Ambient lighting */}
  <div className="absolute inset-[10%] rounded-full bg-mint-200/60 blur-3xl" />

  {/* Ground shadow */}
  <div className="prism-shadow" />

  {/* Rear glass layer */}
  <div
    className="prism-layer prism-back"
    style={{
      transform: `translate(${24 + pointer.x * 3}px, ${15 + pointer.y * 3}px) rotate(${5 + pointer.x * 1.5}deg)`,
    }}
  />

  {/* Middle glass layer */}
  <div
    className="prism-layer prism-middle"
    style={{
      transform: `translate(${-15 + pointer.x * 2}px, ${-8 + pointer.y * 2}px) rotate(${-4 + pointer.y}deg)`,
    }}
  />

  {/* Main glass panel */}
  <div
    className="prism-front"
    style={{
      transform: `
        rotateX(${pointer.y * -5}deg)
        rotateY(${pointer.x * 7}deg)
         scale(${isFocused ? 1.045 : 1})
      `,
    }}
  >
    <img
      src={logo}
      alt="PsychTech Club logo"
      className="prism-logo"
      draggable={false}
    />

    <div className="prism-highlight" />
    <div className="prism-edge-light" />
  </div>



{/* 3D orbital rings behind the prism */}
<div className="orbit-rings" aria-hidden="true">
  <div className="orbit-ring orbit-ring-inner" />
  <div className="orbit-ring orbit-ring-outer" />
</div>

{/* Four words orbiting the logo */}
<div className="word-orbit-track">
  <div className="word-orbit-anchor word-top">
    <span>LEARN</span>
  </div>

  <div className="word-orbit-anchor word-right">
    <span>CONNECT</span>
  </div>

  <div className="word-orbit-anchor word-bottom">
    <span>INNOVATE</span>
  </div>

  <div className="word-orbit-anchor word-left">
    <span>BUILD</span>
  </div>
</div>


{/* CARD A — changes position on scroll */}
<div className={`scroll-card position-${scrollStage}`}>
  <div className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white/90 p-4 shadow-glass backdrop-blur-xl">
    <div className="rounded-xl bg-mint-100 p-3 text-emerald-700">
      <Code2 size={15} />
    </div>
    <div>
      <p className="text-sm font-bold text-forest-900">
        Do you have what it takes?
      </p>
      <p className="mt-1 text-xs text-muted">
        Turn ideas into reality.
      </p>
    </div>
  </div>
</div>

{/* CARD B — moves in the opposite direction */}
<div className={`scroll-card position-${(2 + scrollStage) % 4}`}>
  <div className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white/90 p-4 shadow-glass backdrop-blur-xl">
    <div className="rounded-xl bg-mint-100 p-3 text-emerald-700">
      <Users size={15} />
    </div>
    <div>
      <p className="text-sm font-bold text-forest-900">
        Hop on board this epic journey!
      </p>
      <p className="mt-1 text-xs text-muted">
        And level up like never before.
      </p>
    </div>
  </div>
</div>


  {/* Small decorative particles */}
  <div className="absolute right-[8%] top-[1%] h-3 w-3 rounded-full bg-emerald-500 shadow-lg shadow-emerald-300" />
  <div className="absolute bottom-[10%] left-[8%] h-3 w-3 rounded-full bg-mint-300" />
  <div className="absolute right-[8%] top-[5%] h-4 w-4 rounded-full bg-emerald-500 shadow-lg shadow-emerald-300" />
  <div className="absolute bottom-[8%] left-[12%] h-3 w-3 rounded-full bg-mint-300" />
          </div>
        </div>
      </Container>
    </section>
  );
}
