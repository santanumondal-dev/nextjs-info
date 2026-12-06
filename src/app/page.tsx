import { ArrowUpRight, Compass, Leaf } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "NSP App | A Field Guide to the Living World",
  description:
    "An informational nature journal about forests, rivers, and the creatures in between.",
};

const backPines = Array.from({ length: 28 }, (_, i) => {
  const x = i * 55 - 20;
  const height = 70 + ((i * 29) % 45);
  return `M${x - 26} 520 L${x} ${520 - height} L${x + 26} 520 Z`;
}).join(" ");

const frontPines = Array.from({ length: 34 }, (_, i) => {
  const x = i * 46 - 12;
  const height = 110 + ((i * 47) % 70);
  return `M${x - 30} 520 L${x} ${520 - height} L${x + 30} 520 Z`;
}).join(" ");

const page = () => {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100dvh-1.5rem)] flex-col justify-between overflow-hidden rounded-[2rem] border border-white/10 bg-[#071b14] px-6 pt-24 pb-8 text-[#f2efe3] shadow-2xl shadow-emerald-950/30 sm:px-10 sm:pb-10 lg:px-14 lg:pt-28">
      {/* Scenery */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_80%_-10%,#f2cd8c_0%,#c98f4e_18%,#5f7d5a_44%,#173d2e_70%,#081a14_100%)] opacity-90" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,#05120d_6%,transparent_62%)]" />

        {/* Low sun and haze */}
        <div className="absolute top-16 right-[12%] h-24 w-24 rounded-full bg-[#ffe7b4] opacity-90 blur-[1px] sm:h-36 sm:w-36" />
        <div className="absolute top-8 right-[6%] h-64 w-64 rounded-full bg-[#f6cd91]/35 blur-3xl" />

        {/* Paper-like speckle */}
        <div className="absolute inset-0 [background-image:radial-gradient(circle_at_1px_1px,#ffffff_1px,transparent_0)] [background-size:22px_22px] opacity-[0.14]" />

        {/* Drifting fireflies */}
        <div className="absolute top-[46%] left-[16%] h-1.5 w-1.5 animate-pulse rounded-full bg-[#ffe9ae] shadow-[0_0_14px_5px_rgba(255,220,140,0.35)] delay-300 motion-reduce:animate-none" />
        <div className="absolute top-[58%] left-[34%] h-1 w-1 animate-pulse rounded-full bg-[#ffe9ae] shadow-[0_0_10px_4px_rgba(255,220,140,0.3)] delay-700 motion-reduce:animate-none" />
        <div className="absolute top-[40%] right-[30%] h-1 w-1 animate-pulse rounded-full bg-[#ffe9ae] shadow-[0_0_10px_4px_rgba(255,220,140,0.3)] delay-1000 motion-reduce:animate-none" />
        <div className="absolute top-[62%] right-[14%] h-1.5 w-1.5 animate-pulse rounded-full bg-[#ffe9ae] shadow-[0_0_14px_5px_rgba(255,220,140,0.35)] delay-500 motion-reduce:animate-none" />

        {/* Ridgelines and forest */}
        <svg
          className="absolute inset-x-0 bottom-0 h-[62%] w-full"
          viewBox="0 0 1440 520"
          preserveAspectRatio="none">
          <path
            d="M0 300 C 180 210, 320 340, 470 280 S 760 190, 900 270 S 1200 360, 1440 250 V520 H0 Z"
            fill="#1b4a38"
            opacity="0.55"
          />
          <path
            d="M0 380 C 220 300, 360 420, 560 360 S 880 280, 1060 350 S 1300 430, 1440 360 V520 H0 Z"
            fill="#0e2b21"
            opacity="0.85"
          />
          <path
            d={backPines}
            fill="#0a241a"
            opacity="0.7"
          />
          <path
            d={frontPines}
            fill="#05130e"
          />
          <path
            d="M0 470 C 260 440, 520 500, 760 470 S 1180 440, 1440 480 V520 H0 Z"
            fill="#040e0a"
          />
        </svg>
      </div>

      {/* Top line */}
      <div className="flex items-start justify-between gap-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[0.68rem] font-medium tracking-[0.2em] text-[#e9e3cc] uppercase backdrop-blur-sm">
          <Leaf
            size={13}
            aria-hidden="true"
            className="text-[#d8c48e]"
          />
          Field notes from the living world
        </span>

        <span className="hidden items-center gap-2 font-mono text-[0.68rem] tracking-[0.18em] text-[#e9e3cc]/70 uppercase sm:flex">
          <Compass
            size={13}
            aria-hidden="true"
          />
          46.8523° N / 121.7603° W
        </span>
      </div>

      {/* Message */}
      <div className="max-w-3xl py-14 sm:py-16">
        <p className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both text-[0.7rem] font-semibold tracking-[0.28em] text-[#e6cf9a] uppercase duration-700 motion-reduce:animate-none">
          Issue No. 01 · Into the green
        </p>

        <h1
          id="hero-heading"
          className="animate-in fade-in slide-in-from-bottom-6 fill-mode-both mt-5 text-5xl leading-[0.95] font-medium tracking-tight text-balance delay-150 duration-700 motion-reduce:animate-none sm:text-6xl lg:text-7xl">
          The wild is speaking.
          <span className="mt-1 block font-serif text-[1.08em] font-normal text-[#f4e6c5] italic">
            Are you listening?
          </span>
        </h1>

        <p className="animate-in fade-in slide-in-from-bottom-6 fill-mode-both mt-7 max-w-xl text-base leading-relaxed text-[#e7e3d3]/80 delay-300 duration-700 motion-reduce:animate-none sm:text-lg">
          A quiet field guide to forests, rivers, and the creatures in between.
          Wander through species stories, seasonal notes, and places worth
          protecting.
        </p>

        <div className="animate-in fade-in slide-in-from-bottom-6 fill-mode-both mt-9 flex flex-wrap items-center gap-3 delay-500 duration-700 motion-reduce:animate-none">
          <Link
            href="/service"
            className="group inline-flex items-center gap-2 rounded-full bg-[#f4ecd6] px-6 py-3 text-sm font-semibold text-[#0b241a] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f4ecd6]">
            Start exploring
            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            />
          </Link>

          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-[#f2efe3] transition-colors hover:border-white/50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f4ecd6]">
            Read our story
          </Link>
        </div>
      </div>

      {/* Footer stats */}
      <dl className="animate-in fade-in fill-mode-both grid max-w-2xl grid-cols-3 gap-4 border-t border-white/15 pt-5 delay-700 duration-1000 motion-reduce:animate-none sm:gap-8">
        <div>
          <dt className="text-[0.6rem] tracking-[0.2em] text-[#e7e3d3]/55 uppercase">
            Species
          </dt>
          <dd className="mt-1 font-mono text-lg text-[#f4e6c5] sm:text-2xl">
            1,284
          </dd>
        </div>
        <div className="border-l border-white/10 pl-4 sm:pl-8">
          <dt className="text-[0.6rem] tracking-[0.2em] text-[#e7e3d3]/55 uppercase">
            Field journals
          </dt>
          <dd className="mt-1 font-mono text-lg text-[#f4e6c5] sm:text-2xl">
            37
          </dd>
        </div>
        <div className="border-l border-white/10 pl-4 sm:pl-8">
          <dt className="text-[0.6rem] tracking-[0.2em] text-[#e7e3d3]/55 uppercase">
            Biomes
          </dt>
          <dd className="mt-1 font-mono text-lg text-[#f4e6c5] sm:text-2xl">
            06
          </dd>
        </div>
      </dl>
    </section>
  );
};

export default page;
