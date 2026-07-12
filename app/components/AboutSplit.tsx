'use client';

import Link from 'next/link';
import { FiArrowRight, FiPlay } from 'react-icons/fi';
import { Reveal } from './motion/Reveal';

export default function AboutSplit() {
  return (
    <section className="bg-[#F7F8FA] px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl border border-[#0F1A3C]/10 bg-white p-10 sm:p-14">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F1A3C]/50">
              <span className="h-1.5 w-1.5 bg-[#C9A227]" />
              Who we are
            </div>

            {/* Flat video card — solid navy, no image, no overlay gradient */}
            <div className="group relative mt-6 flex h-64 items-center justify-center border border-[#0F1A3C]/10 bg-[#0F1A3C]">
              <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-5 py-4">
                <span className="num text-xs text-white/40">02:14</span>
                <span className="text-xs font-medium uppercase tracking-wider text-[#E4C466]">
                  Watch
                </span>
              </div>
              <button
                type="button"
                aria-label="Play FiloCash overview video"
                className="flex h-14 w-14 items-center justify-center rounded bg-[#C9A227] text-[#0F1A3C] transition-transform group-hover:scale-105"
              >
                <FiPlay size={20} className="ml-0.5" />
              </button>
              <p className="absolute bottom-4 left-5 text-sm font-semibold text-white">
                FiloCash Overview
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#0F1A3C] sm:text-4xl">
              Most people juggle three apps just to move their own money.
            </h2>
            <p className="mt-6 leading-relaxed text-[#0F1A3C]/65">
              FiloCash is a single account for sending, paying, saving, and
              growing money — built for people who move across borders as often
              as they move between apps. No wire delays. No hidden conversion
              fees. No separate savings app.
            </p>
            <p className="mt-4 leading-relaxed text-[#0F1A3C]/65">
              We built the infrastructure so your money behaves the same way
              wherever you are: fast, visible, and yours.
            </p>

            <Link
              href="/about"
              className="group mt-8 inline-flex items-center gap-2 rounded bg-[#0F1A3C] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1B2A5E]"
            >
              About FiloCash
              <FiArrowRight className="text-[#C9A227] transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
