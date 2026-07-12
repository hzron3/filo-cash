'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMenu, FiX, FiArrowRight } from 'react-icons/fi';

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Security', href: '#security' },
  { label: 'FAQ', href: '#faq' },
];

function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link
      href="/"
      className="flex items-center text-2xl font-extrabold tracking-tight"
    >
      <span className={dark ? 'text-white' : 'text-[#1B2A5E]'}>Filo</span>
      <span className="text-[#9CA3AA]">Ca</span>
      <span className="text-[#C9A227]">$</span>
      <span className="text-[#9CA3AA]">h</span>
    </Link>
  );
}

export { Logo };

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-[#F7F8FA]/95 backdrop-blur transition-shadow ${
        scrolled
          ? 'border-[#0F1A3C]/10 shadow-[0_1px_0_rgba(15,26,60,0.06),0_8px_24px_-16px_rgba(15,26,60,0.25)]'
          : 'border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-[#0F1A3C]/75 transition-colors hover:text-[#1B2A5E]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="px-3 py-2 text-sm font-semibold text-[#1B2A5E] transition-colors hover:text-[#0F1A3C]"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="group inline-flex items-center gap-2 rounded bg-[#1B2A5E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F1A3C]"
          >
            Get started
            <FiArrowRight className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded text-[#1B2A5E] md:hidden"
        >
          {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-hidden border-t border-[#0F1A3C]/10 bg-[#F7F8FA] md:hidden"
          >
            <div className="px-4 pb-6 pt-2">
              <ul className="flex flex-col">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="block border-b border-[#0F1A3C]/8 px-2 py-3.5 text-base font-medium text-[#0F1A3C]/80 hover:text-[#1B2A5E]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-col gap-3">
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="rounded border border-[#1B2A5E]/25 px-5 py-3 text-center text-sm font-semibold text-[#1B2A5E]"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setIsOpen(false)}
                  className="rounded bg-[#1B2A5E] px-5 py-3 text-center text-sm font-semibold text-white"
                >
                  Get started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
