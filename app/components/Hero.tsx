'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiArrowDownLeft,
  FiSend,
  FiDownload,
  FiUsers,
  FiShield,
} from 'react-icons/fi';

const QUICK_ACTIONS = [
  { label: 'Send', icon: FiSend },
  { label: 'Request', icon: FiDownload },
  { label: 'Split', icon: FiUsers },
];

const RECENT_ACTIVITY = [
  {
    initial: 'J',
    name: 'Jess K.',
    note: 'Dinner',
    amount: '-$45.00',
    positive: false,
  },
  {
    initial: 'D',
    name: 'Dad',
    note: 'Birthday',
    amount: '+$200.00',
    positive: true,
  },
  {
    initial: 'T',
    name: 'Tom R.',
    note: 'Coffee',
    amount: '-$18.00',
    positive: false,
  },
];

export default function Hero() {
  const reduce = useReducedMotion();

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 22 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.6,
      delay,
      ease: [0.21, 0.47, 0.32, 0.98] as const,
    },
  });

  return (
    <section className="relative overflow-hidden bg-[#F7F8FA] px-4 pb-24 pt-16 sm:px-6 lg:px-8 lg:pt-24">
      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2">
        {/* Left: copy */}
        <div>
          <motion.h1
            {...fadeUp(0.08)}
            className="mt-6 text-5xl font-extrabold leading-[1.04] tracking-tight text-[#0F1A3C] sm:text-6xl lg:text-[4.25rem]"
          >
            Send money
            <br />
            <span className="text-[#C9A227]">like you mean it.</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="mt-6 max-w-md text-lg leading-relaxed text-[#0F1A3C]/65"
          >
            FiloCash moves cash between people instantly and securely, without
            turning it into a whole thing. No jargon, no gimmicks, just money
            where it needs to go.
          </motion.p>

          <motion.div
            {...fadeUp(0.24)}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/signup"
              className="group inline-flex items-center gap-2 rounded bg-[#1B2A5E] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F1A3C]"
            >
              Open a free account
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#how-it-works"
              className="rounded border border-[#1B2A5E]/25 px-7 py-3.5 text-sm font-semibold text-[#1B2A5E] transition-colors hover:border-[#1B2A5E]/50 hover:bg-white"
            >
              See how it works
            </Link>
          </motion.div>

          <motion.div
            {...fadeUp(0.32)}
            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#0F1A3C]/55"
          >
            <span className="inline-flex items-center gap-2">
              <FiShield className="text-[#C9A227]" />
              Regulated &amp; licensed
            </span>
            <span>
              <span className="num font-semibold text-[#0F1A3C]">280,000+</span>{' '}
              people already use FiloCash
            </span>
          </motion.div>
        </div>

        {/* Right: phone mockup */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.2,
            ease: [0.21, 0.47, 0.32, 0.98],
          }}
          className="flex justify-center"
        >
          <motion.div
            animate={reduce ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-[310px] rounded-[2rem] border border-[#0F1A3C]/10 bg-[#0F1A3C] p-3 shadow-2xl shadow-[#0F1A3C]/25"
          >
            <div className="rounded-[1.6rem] bg-[#0F1A3C] px-6 pb-8 pt-5">
              {/* Status bar */}
              <div className="num flex items-center justify-between text-xs text-white/60">
                <span>9:41</span>
                <span className="h-2.5 w-8 rounded-sm border border-white/30" />
              </div>

              {/* Balance */}
              <div className="mt-8 text-center">
                <p className="text-xs uppercase tracking-widest text-white/40">
                  Total balance
                </p>
                <p className="num mt-2 text-4xl font-bold text-white">
                  $3,840.00
                </p>
                <p className="num mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#7FD99A]">
                  <FiArrowUpRight />
                  +$240 this week
                </p>
              </div>

              {/* Quick actions */}
              <div className="mt-8 flex justify-between gap-3">
                {QUICK_ACTIONS.map(({ label, icon: Icon }) => (
                  <div
                    key={label}
                    className="flex flex-1 flex-col items-center gap-2"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded bg-[#C9A227] text-[#0F1A3C]">
                      <Icon size={18} />
                    </span>
                    <span className="text-xs font-medium text-white/70">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Recent activity */}
              <p className="mt-9 text-xs font-medium uppercase tracking-wider text-white/40">
                Recent
              </p>
              <div className="mt-3 flex flex-col gap-4">
                {RECENT_ACTIVITY.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded bg-white/10 text-xs font-semibold text-white">
                        {item.initial}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-white">
                          {item.name}
                        </p>
                        <p className="text-xs text-white/40">{item.note}</p>
                      </div>
                    </div>
                    <span
                      className={`num inline-flex items-center gap-1 text-sm font-semibold ${
                        item.positive ? 'text-[#7FD99A]' : 'text-white/70'
                      }`}
                    >
                      {item.positive ? (
                        <FiArrowDownLeft size={13} />
                      ) : (
                        <FiArrowUpRight size={13} />
                      )}
                      {item.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
