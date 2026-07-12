'use client';

import { FiSend, FiCreditCard, FiTarget, FiTrendingUp } from 'react-icons/fi';
import { Reveal, RevealGroup, RevealItem } from './motion/Reveal';

const STEPS = [
  {
    icon: FiSend,
    label: 'Send',
    description: 'Move money across borders in seconds, not days.',
  },
  {
    icon: FiCreditCard,
    label: 'Pay',
    description: 'Settle bills and merchants directly from your balance.',
  },
  {
    icon: FiTarget,
    label: 'Save',
    description: 'Set goals and watch your savings grow automatically.',
  },
  {
    icon: FiTrendingUp,
    label: 'Grow',
    description: 'Earn on idle cash with rates that beat a typical bank.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 bg-white px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F1A3C]/50">
            <span className="h-1.5 w-1.5 bg-[#C9A227]" />
            How it works
          </div>
          <h2 className="mt-4 max-w-xl text-4xl font-extrabold tracking-tight text-[#0F1A3C]">
            One account. Four things it does well.
          </h2>
        </Reveal>

        <RevealGroup className="mt-14 grid gap-px border border-[#0F1A3C]/10 bg-[#0F1A3C]/10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <RevealItem key={step.label} className="group bg-white p-8 transition-colors hover:bg-[#F7F8FA]">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded bg-[#1B2A5E]/8 text-[#1B2A5E] transition-colors group-hover:bg-[#C9A227] group-hover:text-[#0F1A3C]">
                  <step.icon size={20} />
                </span>
                <span className="num text-xs font-semibold text-[#9CA3AA]">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-[#0F1A3C]">{step.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#0F1A3C]/60">
                {step.description}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
