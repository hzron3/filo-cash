import Link from 'next/link';

const FOOTER_COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Send money', href: '#' },
      { label: 'Pay bills', href: '#' },
      { label: 'Save', href: '#' },
      { label: 'Grow', href: '#' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', href: '#' },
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
  { label: 'Secure' },
  { label: 'Fast' },
  { label: 'Global' },
  { label: 'Reliable' },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#E4C466]/30 bg-[#0F1A3C] text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          {/* Brand column */}
          <div className="col-span-2">
            <Link
              href="/"
              className="flex items-center gap-0.5 text-2xl font-extrabold tracking-tight"
            >
              <span className="text-white">Filo</span>
              <span className="text-[#9CA3AA]">Ca</span>
              <span className="bg-gradient-to-b from-[#E4C466] to-[#C9A227] bg-clip-text text-transparent">
                $
              </span>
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
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C9A227]" />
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
            {['Twitter', 'Instagram', 'LinkedIn'].map((social) => (
              <Link
                key={social}
                href="#"
                className="text-xs font-medium text-white/50 hover:text-[#E4C466]"
              >
                {social}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
