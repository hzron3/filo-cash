'use client';

import { FiZap, FiEye, FiSmartphone, FiRepeat, FiBell, FiPieChart } from 'react-icons/fi';
import { Reveal, RevealGroup, RevealItem } from './motion/Reveal';
import FeatureShowcase from './FeatureShowcase';

const FEATURE_GRID = [
  { icon: FiZap, title: 'Instant transfers', text: 'Payments land in seconds on the fastest available rail.' },
  { icon: FiEye, title: 'Real rates, upfront', text: 'The mid-market rate and the exact fee, before you confirm.' },
  { icon: FiSmartphone, title: 'One app for everything', text: 'Send, pay, save, and grow without switching apps.' },
  { icon: FiRepeat, title: 'Recurring payments', text: 'Schedule rent, remittances, and bills once. Done.' },
  { icon: FiBell, title: 'Live notifications', text: 'Know the moment money moves in or out of your account.' },
  { icon: FiPieChart, title: 'Spending insights', text: 'See where your money goes, grouped automatically.' },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-20 bg-[#F7F8FA] px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F1A3C]/50">
            <span className="h-1.5 w-1.5 bg-[#C9A227]" />
            Features
          </div>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#0F1A3C]">
            Everything your money needs. Nothing it doesn&apos;t.
          </h2>
        </Reveal>

        {/* Icon grid */}
        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURE_GRID.map((f) => (
            <RevealItem
              key={f.title}
              className="group border border-[#0F1A3C]/10 bg-white p-7 transition-colors hover:border-[#1B2A5E]/30"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded bg-[#1B2A5E]/8 text-[#1B2A5E] transition-colors group-hover:bg-[#C9A227] group-hover:text-[#0F1A3C]">
                <f.icon size={20} />
              </span>
              <h3 className="mt-5 text-lg font-bold text-[#0F1A3C]">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#0F1A3C]/60">{f.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Deep-dive showcases */}
        <div className="mt-24 space-y-24">
          <FeatureShowcase
            eyebrow="Payments, Global"
            title="Send money like you'd send a text"
            description="Transfer to over 180 countries in seconds. FiloCash routes every payment through the fastest available rail and shows you the real exchange rate before you confirm — no surprises on the other end."
            stats={[
              { value: '180+', label: 'Countries reached' },
              { value: '<10s', label: 'Average transfer time' },
              { value: '0%', label: 'Hidden conversion fees' },
            ]}
            panel="transfer"
            ctaHref="#"
          />

          <FeatureShowcase
            eyebrow="Savings, Automated"
            title="Save toward something, automatically"
            description="Set a goal and FiloCash rounds up spare change, schedules recurring deposits, and moves idle balance into a growth account earning real interest — all without you lifting a finger."
            stats={[
              { value: '4.2%', label: 'Avg. annual yield' },
              { value: '100k+', label: 'Active savers' },
              { value: '$0', label: 'Minimum to start' },
            ]}
            panel="savings"
            ctaHref="#"
            reverse
          />
        </div>
      </div>
    </section>
  );
}
