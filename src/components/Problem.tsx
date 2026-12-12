import { FadeIn } from "./FadeIn";

const problems = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    label: "Scattered across WhatsApp",
    headline: "Requests arriving from every direction",
    body: "Ride requests came in through separate WhatsApp groups — one per hotel. No central view. By the time an organizer saw a message, the headcount had already changed in the replies.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    label: "Headcounts that never stay still",
    headline: "Four passengers. Wait — now six. Actually three.",
    body: "Athletes miss check-in times, coaches add last-minute passengers, and new pickup times arrive mid-morning. Every change means re-checking which van can still absorb it.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="1" y="3" width="15" height="13" rx="2" />
        <path d="M16 8h4a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1" />
        <circle cx="6.5" cy="17.5" r="2.5" />
        <circle cx="18.5" cy="17.5" r="2.5" />
      </svg>
    ),
    label: "Limited vans, infinite decisions",
    headline: "9 seats, 5 hotels, and a constant merge puzzle",
    body: "With a small fleet shared across hotels, every request had to be manually weighed: is it worth picking up a second group nearby? Who takes priority when two requests overlap? Vans fuller first — but no tool enforced that.",
  },
];

export function Problem() {
  return (
    <section
      id="problem"
      className="bg-slate-50 py-24 lg:py-32"
      aria-labelledby="problem-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <div className="text-center mb-14">
            <span className="inline-block rounded-full bg-slate-200 px-4 py-1.5 text-xs font-semibold text-slate-600 uppercase tracking-wider mb-4">
              The Problem
            </span>
            <h2
              id="problem-heading"
              className="font-display font-extrabold text-slate-900 text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight tracking-tight"
            >
              We know what event-week chaos looks like.
              <br />
              We lived it.
            </h2>
            <p className="mt-4 text-slate-500 text-lg max-w-xl mx-auto">
              These are not hypothetical pain points — they come directly from
              coordinating delegations at Bolzano 2026.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {problems.map((p, i) => (
            <FadeIn key={p.label} delay={i * 100}>
              <article className="rounded-2xl bg-white border border-slate-200 p-7 h-full flex flex-col hover:shadow-md hover:border-slate-300 transition-all duration-300">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                  {p.icon}
                </div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-cyan">
                  {p.label}
                </div>
                <h3 className="font-display font-bold text-slate-900 text-lg leading-snug mb-3">
                  {p.headline}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed flex-1">
                  {p.body}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
