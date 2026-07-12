const RATES = [
  { pair: 'USD → KES', rate: '129.42' },
  { pair: 'GBP → NGN', rate: '1,986.10' },
  { pair: 'EUR → GHS', rate: '16.84' },
  { pair: 'USD → INR', rate: '84.61' },
  { pair: 'CAD → PHP', rate: '41.27' },
  { pair: 'USD → MXN', rate: '18.93' },
  { pair: 'AUD → VND', rate: '16,412' },
  { pair: 'USD → UGX', rate: '3,702' },
  { pair: 'GBP → PKR', rate: '352.18' },
  { pair: 'EUR → TZS', rate: '2,841' },
];

/**
 * Live-feel mid-market FX strip. Fintech signature element:
 * shows the real rates the product is about, in tabular mono.
 * Duplicated list = seamless infinite marquee (CSS keyframes,
 * paused on hover, disabled under prefers-reduced-motion).
 */
export default function FxTicker() {
  const doubled = [...RATES, ...RATES];

  return (
    <div
      aria-label="Live mid-market exchange rates"
      className="overflow-hidden border-y border-[#E4C466]/25 bg-[#0F1A3C]"
    >
      <div className="ticker-track flex w-max items-center">
        {doubled.map((item, i) => (
          <div
            key={`${item.pair}-${i}`}
            aria-hidden={i >= RATES.length}
            className="flex items-center gap-3 border-r border-white/8 px-8 py-3"
          >
            <span className="text-xs font-medium tracking-wide text-white/50">
              {item.pair}
            </span>
            <span className="num text-sm font-semibold text-[#E4C466]">
              {item.rate}
            </span>
          </div>
        ))}
      </div>
      <p className="sr-only">
        Indicative mid-market rates. Live rates are shown in the app before you confirm.
      </p>
    </div>
  );
}
