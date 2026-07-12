'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FiPlus } from 'react-icons/fi';
import { Reveal } from './motion/Reveal';

const FAQS = [
  {
    q: 'Is FiloCash free to use?',
    a: 'Opening an account, holding a balance, and receiving money are free. Transfers show a small, flat fee upfront — you see the exact amount and the mid-market exchange rate before you confirm anything.',
  },
  {
    q: 'How fast do transfers arrive?',
    a: 'Most transfers arrive in under 10 seconds. A small number of routes depend on the receiving bank and can take up to one business day — we tell you the expected arrival time before you send.',
  },
  {
    q: 'Which countries does FiloCash support?',
    a: 'You can send to over 180 countries. Recipients can receive to a bank account, mobile money wallet, or their own FiloCash balance depending on the destination.',
  },
  {
    q: 'Is my money safe with FiloCash?',
    a: 'Yes. Customer funds are safeguarded in segregated accounts, separate from our operating money. The platform uses bank-grade encryption, biometric sign-in, and 24/7 fraud monitoring.',
  },
  {
    q: 'Do I need a bank account to sign up?',
    a: 'No. You can open a FiloCash account with just a government-issued ID and a phone number, then top up by card, bank transfer, or mobile money.',
  },
];

function FaqItem({
  q,
  a,
  isOpen,
  onToggle,
  id,
}: {
  q: string;
  a: string;
  isOpen: boolean;
  onToggle: () => void;
  id: string;
}) {
  const reduce = useReducedMotion();

  return (
    <div className="border-b border-[#0F1A3C]/12">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`${id}-panel`}
        className="flex w-full items-center justify-between gap-6 py-6 text-left"
      >
        <span className="text-base font-semibold text-[#0F1A3C] sm:text-lg">{q}</span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: reduce ? 0 : 0.2 }}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-[#0F1A3C]/15 text-[#1B2A5E]"
        >
          <FiPlus size={16} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`${id}-panel`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.28, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-6 leading-relaxed text-[#0F1A3C]/65">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 bg-white px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <Reveal>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F1A3C]/50">
              <span className="h-1.5 w-1.5 bg-[#C9A227]" />
              FAQ
            </div>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#0F1A3C]">
              Questions, answered.
            </h2>
            <p className="mt-5 max-w-sm leading-relaxed text-[#0F1A3C]/60">
              Can&apos;t find what you&apos;re looking for? Our support team
              replies in minutes, not days.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border-t border-[#0F1A3C]/12">
              {FAQS.map((faq, i) => (
                <FaqItem
                  key={faq.q}
                  id={`faq-${i}`}
                  q={faq.q}
                  a={faq.a}
                  isOpen={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
