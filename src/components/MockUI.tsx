export function RideRequestCard() {
  return (
    <div
      className="rounded-2xl border border-navy-700 bg-navy-800 p-5 shadow-2xl w-full max-w-sm font-sans text-sm"
      aria-hidden="true"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">
            Ride Request
          </span>
          <span className="text-slate-500 text-xs">#042</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-900/60 px-2.5 py-1 text-xs font-semibold text-cyan">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse-dot" />
          Assigned
        </span>
      </div>

      {/* Route */}
      <div className="mb-4 space-y-1.5">
        <div className="flex items-center gap-2 text-white font-medium">
          <span className="h-2 w-2 rounded-full bg-cyan shrink-0" />
          Hotel Sheraton
        </div>
        <div className="ml-1 h-5 border-l border-dashed border-navy-600" />
        <div className="flex items-center gap-2 text-white font-medium">
          <span className="h-2 w-2 rounded-full bg-slate-400 shrink-0" />
          Diving Pool — Piscina Lido
        </div>
      </div>

      {/* Meta row */}
      <div className="flex items-center gap-4 mb-4 text-slate-400 text-xs">
        <span className="flex items-center gap-1">
          <ClockIcon />
          09:30
        </span>
        <span className="flex items-center gap-1">
          <UsersIcon />
          4 passengers
        </span>
        <span className="flex items-center gap-1">
          <FlagIcon />
          Italy
        </span>
      </div>

      {/* Divider */}
      <div className="border-t border-navy-700 mb-4" />

      {/* Driver + Van */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-xs text-slate-500 mb-0.5">Driver</div>
          <div className="text-white font-medium text-sm">Marco R.</div>
        </div>
        <div>
          <div className="text-xs text-slate-500 mb-0.5">Vehicle</div>
          <div className="text-white font-medium text-sm">Fiat Ducato</div>
        </div>
      </div>

      {/* Seat bar */}
      <div>
        <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
          <span>Capacity</span>
          <span className="text-cyan font-medium">4 / 9 seats</span>
        </div>
        <div className="flex gap-1">
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className={`h-2 flex-1 rounded-sm ${
                i < 4 ? "bg-cyan" : "bg-navy-700"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function DelegationCard() {
  const delegations = [
    { name: "Italy", code: "ITA", rides: 12, status: "active" },
    { name: "Germany", code: "GER", rides: 8, status: "active" },
    { name: "Spain", code: "ESP", rides: 10, status: "pending" },
    { name: "France", code: "FRA", rides: 7, status: "active" },
    { name: "Austria", code: "AUT", rides: 5, status: "active" },
  ];

  return (
    <div
      className="rounded-2xl border border-navy-700 bg-navy-800 p-5 shadow-2xl w-full max-w-sm font-sans text-sm"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">
          Delegations — Bolzano 2026
        </span>
        <span className="text-cyan text-xs font-semibold">5 teams</span>
      </div>
      <div className="space-y-3">
        {delegations.map((d) => (
          <div key={d.code} className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="h-7 w-7 rounded-lg bg-navy-700 flex items-center justify-center text-xs font-bold text-slate-300">
                {d.code}
              </div>
              <span className="text-white font-medium">{d.name}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-slate-500 text-xs">{d.rides} rides</span>
              <span
                className={`h-2 w-2 rounded-full ${
                  d.status === "active" ? "bg-cyan" : "bg-slate-500"
                }`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ClockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function FlagIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
      <line x1="4" y1="22" x2="4" y2="15" />
    </svg>
  );
}
