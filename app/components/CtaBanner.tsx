'use client';

import Link from 'next/link';
import { FiArrowRight, FiShield } from 'react-icons/fi';
import { Reveal } from './motion/Reveal';

export default function CtaBanner() {
  return (
    <section className="bg-white px-4 py-24 sm:px-6 lg:px-8">
      <Reveal className="mx-auto max-w-6xl">
        <div className="border border-[#E4C466]/30 bg-[#0F1A3C] px-8 py-16 text-center sm:px-16">
          <div className="mx-auto flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
            <span className="h-1.5 w-1.5 bg-[#C9A227]" />
            Get started
          </div>
          <h2 className="mx-auto mt-5 max-w-xl text-4xl font-extrabold tracking-tight text-white">
            Your money, wherever you&apos;re headed next.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-white/60">
            Open a FiloCash account in minutes. No paperwork, no branch visits,
            no waiting.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/signup"
              className="group inline-flex items-center gap-2 rounded bg-[#C9A227] px-7 py-3.5 text-sm font-semibold text-[#0F1A3C] transition-colors hover:bg-[#E4C466]"
            >
              Create free account
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#how-it-works"
              className="rounded border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/50"
            >
              Learn more
            </Link>
          </div>

          {/* Trust signal beside the CTA — where the decision happens */}
          <p className="mt-7 inline-flex items-center gap-2 text-xs text-white/50">
            <FiShield className="text-[#E4C466]" />
            Funds safeguarded · Licensed &amp; regulated · No hidden fees
          </p>
        </div>
      </Reveal>
    </section>
  );
}
