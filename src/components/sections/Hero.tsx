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
import { useState, type PointerEvent } from "react";

export default function Hero() {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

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
    <section className="relative isolate overflow-hidden bg-mint-50">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[550px] w-[550px] rounded-full bg-mint-200/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 -left-40 -z-10 h-[450px] w-[450px] rounded-full bg-emerald-100/70 blur-3xl" />

      <Container>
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

          

{/* Right: Interactive glass showcase */}
<div
  className="relative mx-auto flex aspect-square w-full max-w-[540px] items-center justify-center"
  onPointerMove={handlePointerMove}
  onPointerLeave={() => setPointer({ x: 0, y: 0 })}
>
  {/* Ambient glow */}
  <div className="absolute h-[85%] w-[85%] rounded-full bg-mint-200/60 blur-3xl" />

  {/* Background rings */}
  <div className="absolute h-[82%] w-[82%] rounded-full border border-emerald-200/50" />
  <div className="absolute h-[68%] w-[68%] rounded-full border border-emerald-200/40" />

  {/* Main glass cuboid */}
  <div
    className="glass-cuboid relative z-10 flex aspect-square w-[48%] items-center justify-center"
    style={{
      transform: `
        perspective(900px)
        rotateX(${pointer.y * -7}deg)
        rotateY(${pointer.x * 9}deg)
        translateZ(0)
      `,
    }}
  >
    {/* Logo sealed inside the glass */}
    <img
      src={logo}
      alt="PsychTech official logo"
      className="relative z-10 h-[65%] w-[65%] object-contain"
      draggable={false}
    />

    {/* Glass reflection */}
    <div className="glass-reflection" />
  </div>

  {/* Floating glass capsules */}
  <div
    className="glass-capsule capsule-learn"
    style={{
      transform: `translate3d(${pointer.x * -15}px, ${pointer.y * -12}px, 0)`,
    }}
  >
    LEARN
  </div>

  <div
    className="glass-capsule capsule-connect"
    style={{
      transform: `translate3d(${pointer.x * 13}px, ${pointer.y * -9}px, 0)`,
    }}
  >
    CONNECT
  </div>

  <div
    className="glass-capsule capsule-innovate"
    style={{
      transform: `translate3d(${pointer.x * 16}px, ${pointer.y * 12}px, 0)`,
    }}
  >
    INNOVATE
  </div>

  <div
    className="glass-capsule capsule-build"
    style={{
      transform: `translate3d(${pointer.x * -13}px, ${pointer.y * 15}px, 0)`,
    }}
  >
    BUILD
  </div>

  {/* Small decorative particles */}
  <div className="absolute right-[8%] top-[10%] h-3 w-3 rounded-full bg-emerald-500 shadow-lg shadow-emerald-300" />
  <div className="absolute bottom-[10%] left-[8%] h-3 w-3 rounded-full bg-mint-300" />



            {/* Floating information cards */}
            <div className="absolute left-0 top-[16%] rounded-2xl border border-white/80 bg-white/85 p-4 shadow-glass backdrop-blur-xl sm:p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-mint-100 p-3 text-emerald-700">
                  <Code2 size={22} />
                </div>
                <div>
                  <p className="text-sm font-bold text-forest-900">
                    Do You Have What It Takes?
                  </p>
                  <p className="text-xs text-muted">
                    Turn ideas into reality
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute bottom-[15%] right-0 rounded-2xl border border-white/80 bg-white/85 p-4 shadow-glass backdrop-blur-xl sm:p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-mint-100 p-3 text-emerald-700">
                  <Users size={22} />
                </div>
                <div>
                  <p className="text-sm font-bold text-forest-900">
                    A War Against Self!
                  </p>
                  <p className="text-xs text-muted">
                    Onboard To This Journey
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute right-[8%] top-[5%] h-4 w-4 rounded-full bg-emerald-500 shadow-lg shadow-emerald-300" />
            <div className="absolute bottom-[8%] left-[12%] h-3 w-3 rounded-full bg-mint-300" />
          </div>
        </div>
      </Container>
    </section>
  );
}
