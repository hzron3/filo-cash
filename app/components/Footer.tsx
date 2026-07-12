import Link from 'next/link';
import {
  FiShield,
  FiZap,
  FiGlobe,
  FiCheckCircle,
  FiTwitter,
  FiInstagram,
  FiLinkedin,
} from 'react-icons/fi';

const FOOTER_COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Send money', href: '#features' },
      { label: 'Pay bills', href: '#features' },
      { label: 'Save', href: '#features' },
      { label: 'Grow', href: '#features' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', href: '/about' },
      { label: 'Careers', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Terms of service', href: '#' },
      { label: 'Privacy policy', href: '#' },
      { label: 'Compliance', href: '#' },
    ],
  },
];

const TRUST_BADGES = [
  { label: 'Secure', icon: FiShield },
  { label: 'Fast', icon: FiZap },
  { label: 'Global', icon: FiGlobe },
  { label: 'Reliable', icon: FiCheckCircle },
];

const SOCIALS = [
  { label: 'Twitter', href: '#', icon: FiTwitter },
  { label: 'Instagram', href: '#', icon: FiInstagram },
  { label: 'LinkedIn', href: '#', icon: FiLinkedin },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#E4C466]/25 bg-[#0F1A3C] text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          {/* Brand column */}
          <div className="col-span-2">
            <Link
              href="/"
              className="flex items-center text-2xl font-extrabold tracking-tight"
            >
              <span className="text-white">Filo</span>
              <span className="text-[#9CA3AA]">Ca</span>
              <span className="text-[#C9A227]">$</span>
              <span className="text-[#9CA3AA]">h</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-white/60">
              Your money. Anywhere. Anytime.
            </p>

            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {TRUST_BADGES.map((badge) => (
                <li
                  key={badge.label}
                  className="flex items-center gap-1.5 text-xs font-medium text-white/70"
                >
                  <badge.icon size={13} className="text-[#C9A227]" />
                  {badge.label}
                </li>
              ))}
            </ul>
          </div>

          {/* Link columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-white">{col.title}</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/60 transition-colors hover:text-[#E4C466]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} FiloCash. All rights reserved.
          </p>
          <div className="flex gap-4">
            {SOCIALS.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded border border-white/15 text-white/60 transition-colors hover:border-[#E4C466]/50 hover:text-[#E4C466]"
              >
                <social.icon size={15} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
