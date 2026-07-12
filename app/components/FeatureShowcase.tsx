'use client';

import Link from 'next/link';
import { FiArrowRight, FiCheck, FiGlobe, FiTarget } from 'react-icons/fi';
import { Reveal } from './motion/Reveal';

type Stat = { value: string; label: string };

type FeatureShowcaseProps = {
  eyebrow: string;
  title: string;
  description: string;
  stats: Stat[];
  panel: 'transfer' | 'savings';
  ctaLabel?: string;
  ctaHref?: string;
  reverse?: boolean;
};

/* ---- Product UI panels (show the product, not stock photos) ---- */

function TransferPanel() {
  return (
    <div className="border border-[#0F1A3C]/10 bg-white p-6 shadow-xl shadow-[#0F1A3C]/8 sm:p-8">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-[#0F1A3C]">Send money</p>
        <span className="inline-flex items-center gap-1.5 bg-[#1B2A5E]/8 px-2.5 py-1 text-xs font-semibold text-[#1B2A5E]">
          <FiGlobe size={12} />
          180+ countries
        </span>
      </div>

      <div className="mt-6 space-y-3">
        <div className="border border-[#0F1A3C]/12 p-4">
          <p className="text-xs text-[#0F1A3C]/50">You send</p>
          <div className="mt-1 flex items-baseline justify-between">
            <span className="num text-2xl font-bold text-[#0F1A3C]">1,000.00</span>
            <span className="text-sm font-semibold text-[#0F1A3C]/70">USD</span>
          </div>
        </div>
        <div className="border border-[#0F1A3C]/12 p-4">
          <p className="text-xs text-[#0F1A3C]/50">They receive</p>
          <div className="mt-1 flex items-baseline justify-between">
            <span className="num text-2xl font-bold text-[#0F1A3C]">129,420.00</span>
            <span className="text-sm font-semibold text-[#0F1A3C]/70">KES</span>
          </div>
        </div>
      </div>

      <div className="num mt-4 space-y-2 text-xs text-[#0F1A3C]/55">
        <div className="flex justify-between">
          <span>Mid-market rate</span>
          <span className="font-semibold text-[#0F1A3C]">1 USD = 129.42 KES</span>
        </div>
        <div className="flex justify-between">
          <span>Fee</span>
          <span className="font-semibold text-[#0F1A3C]">$2.40</span>
        </div>
        <div className="flex justify-between">
          <span>Arrives</span>
          <span className="font-semibold text-[#0F1A3C]">in seconds</span>
        </div>
      </div>

      <button
        type="button"
        className="mt-6 w-full rounded bg-[#1B2A5E] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0F1A3C]"
      >
        Review transfer
      </button>
    </div>
  );
}

function SavingsPanel() {
  const goals = [
    { name: 'Emergency fund', saved: 4200, target: 5000 },
    { name: 'New laptop', saved: 890, target: 1400 },
    { name: 'December trip', saved: 310, target: 1200 },
  ];

  return (
    <div className="border border-[#0F1A3C]/10 bg-[#0F1A3C] p-6 shadow-xl shadow-[#0F1A3C]/20 sm:p-8">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-white">Savings goals</p>
        <span className="inline-flex items-center gap-1.5 bg-[#C9A227] px-2.5 py-1 text-xs font-semibold text-[#0F1A3C]">
          <FiTarget size={12} />
          4.2% APY
        </span>
      </div>

      <div className="mt-6 space-y-5">
        {goals.map((goal) => {
          const pct = Math.round((goal.saved / goal.target) * 100);
          return (
            <div key={goal.name}>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-white">{goal.name}</span>
                <span className="num text-white/60">
                  ${goal.saved.toLocaleString()} / ${goal.target.toLocaleString()}
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full bg-white/10">
                <div className="h-full bg-[#C9A227]" style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-7 flex items-center gap-2 border-t border-white/10 pt-5 text-xs text-white/55">
        <FiCheck className="text-[#7FD99A]" />
        Round-ups on: spare change saved automatically
      </div>
    </div>
  );
}

/* ---- Section ---- */

export default function FeatureShowcase({
  eyebrow,
  title,
  description,
  stats,
  panel,
  ctaLabel = 'Explore',
  ctaHref = '#',
  reverse = false,
}: FeatureShowcaseProps) {
  return (
    <div
      className={`mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 ${
        reverse ? 'lg:[&>*:first-child]:order-2' : ''
      }`}
    >
      {/* Copy column */}
      <Reveal>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F1A3C]/50">
          <span className="h-1.5 w-1.5 bg-[#C9A227]" />
          {eyebrow}
        </div>

        <h3 className="mt-4 text-4xl font-extrabold tracking-tight text-[#0F1A3C]">
          {title}
        </h3>

        <p className="mt-5 max-w-md text-base leading-relaxed text-[#0F1A3C]/65">
          {description}
        </p>

        <div className="mt-9 flex flex-wrap gap-x-10 gap-y-6">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="num text-3xl font-extrabold text-[#0F1A3C]">{stat.value}</p>
              <p className="mt-1 max-w-[9rem] text-xs font-medium uppercase tracking-wide text-[#0F1A3C]/45">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <Link
          href={ctaHref}
          className="group mt-10 inline-flex items-center gap-2 text-sm font-semibold text-[#1B2A5E]"
        >
          {ctaLabel}
          <FiArrowRight className="transition-transform group-hover:translate-x-1" />
        </Link>
      </Reveal>

      {/* Product panel column */}
      <Reveal delay={0.1} y={32}>
        {panel === 'transfer' ? <TransferPanel /> : <SavingsPanel />}
      </Reveal>
    </div>
  );
}
