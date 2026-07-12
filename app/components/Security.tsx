'use client';

import { FiLock, FiShield, FiSmartphone, FiEyeOff } from 'react-icons/fi';
import { Reveal, RevealGroup, RevealItem } from './motion/Reveal';

const PILLARS = [
  {
    icon: FiLock,
    title: 'Bank-grade encryption',
    text: 'AES-256 encryption at rest and TLS 1.3 in transit. Your data is unreadable to anyone but you.',
  },
  {
    icon: FiShield,
    title: 'Licensed & regulated',
    text: 'FiloCash operates under full regulatory licensing, with customer funds held safeguarded and separate.',
  },
  {
    icon: FiSmartphone,
    title: 'Biometric sign-in',
    text: 'Face and fingerprint unlock, device binding, and instant card freeze from the app.',
  },
  {
    icon: FiEyeOff,
    title: 'You control your data',
    text: 'We never sell your data. Manage permissions and export or delete your information any time.',
  },
];

export default function Security() {
  return (
    <section id="security" className="scroll-mt-20 bg-[#0F1A3C] px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <Reveal>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
              <span className="h-1.5 w-1.5 bg-[#C9A227]" />
              Security
            </div>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-white">
              Built like a vault. Feels like an app.
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-white/60">
              Every transfer, balance, and login is protected by the same
              standards banks are held to — monitored around the clock, every
              day of the year.
            </p>

            <div className="num mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-8">
              <div>
                <p className="text-3xl font-extrabold text-[#E4C466]">99.99%</p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-white/45">
                  Platform uptime
                </p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-[#E4C466]">24/7</p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-white/45">
                  Fraud monitoring
                </p>
              </div>
            </div>
          </Reveal>

          <RevealGroup className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
            {PILLARS.map((p) => (
              <RevealItem key={p.title} className="bg-[#0F1A3C] p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded bg-white/8 text-[#E4C466]">
                  <p.icon size={20} />
                </span>
                <h3 className="mt-5 text-lg font-bold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{p.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
