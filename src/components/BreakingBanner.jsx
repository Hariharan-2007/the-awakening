const TICKER_ITEMS = [
  "● BREAKING: First confirmed cases emerge in Tokyo — 6:02 AM UTC",
  "● LIVE: UN Security Council convenes emergency session",
  "● ALERT: WHO declares global health monitoring protocol",
  "● UPDATE: MIT researchers publish preliminary Mori Classification",
  "● REPORT: 47+ countries confirm widespread ability emergence",
  "● DEVELOPING: Aviation authorities ground 400+ flights worldwide",
  "● EXCLUSIVE: Pentagon confirms Task Force AURORA activation",
  "● CONFIRMED: CERN detects unprecedented Mori Radiation signature",
];

export default function BreakingBanner() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div
      className="w-full bg-red-900/30 border-y border-red-500/30 overflow-hidden py-2.5"
      role="marquee"
      aria-label="Breaking news ticker"
      aria-live="polite"
    >
      <div className="flex items-center">
        {/* Label */}
        <div className="flex-shrink-0 flex items-center gap-2 pl-4 pr-6 border-r border-red-500/40 mr-4">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
          </span>
          <span className="text-red-400 font-black text-xs tracking-widest uppercase whitespace-nowrap">
            Breaking
          </span>
        </div>

        {/* Ticker */}
        <div className="ticker-wrapper flex-1">
          <div className="ticker-content">
            {doubled.map((item, i) => (
              <span key={i} className="text-slate-300 text-xs font-medium tracking-wide px-8 whitespace-nowrap">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
