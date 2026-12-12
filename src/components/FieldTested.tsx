import { FadeIn } from "./FadeIn";

const stats = [
  { value: "5", label: "national delegations" },
  { value: "4", label: "user roles" },
  { value: "1", label: "event, live pilot" },
];

export function FieldTested() {
  return (
    <section
      id="field-tested"
      className="bg-navy py-24 lg:py-32 relative overflow-hidden"
      aria-labelledby="field-tested-heading"
    >
      {/* Background glow */}
      <div
        className="pointer-events-none absolute top-0 right-1/4 w-96 h-96 rounded-full opacity-10"
        style={{
          background:
            "radial-gradient(circle, rgba(0,180,216,0.5) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <FadeIn>
          <span className="inline-block rounded-full border border-cyan/30 bg-cyan/10 px-4 py-1.5 text-xs font-semibold text-cyan uppercase tracking-wider mb-6">
            Field-tested
          </span>
          <h2
            id="field-tested-heading"
            className="font-display font-extrabold text-white text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight tracking-tight mb-6"
          >
            Built from real operations.
            <br />
            <span className="text-cyan">Tested in the field.</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed max-w-2xl mx-auto mb-12">
            Relay was piloted live at Bolzano 2026, an international diving
            event. We ran the platform with 5 national delegations using all
            core features — ride requests, driver assignments, and
            multi-role access — under real event pressure.
          </p>
        </FadeIn>

        {/* Stats */}
        <FadeIn delay={150}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-navy-700 rounded-2xl overflow-hidden border border-navy-700 mb-12">
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-navy-800 px-8 py-8 flex flex-col items-center"
              >
                <span className="font-display font-black text-5xl text-cyan leading-none mb-2">
                  {s.value}
                </span>
                <span className="text-slate-400 text-sm text-center">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Learning callout */}
        <FadeIn delay={250}>
          <div className="rounded-2xl border border-navy-700 bg-navy-800 p-8 text-left">
            <div className="flex items-start gap-4">
              <div className="shrink-0 mt-1 h-8 w-8 rounded-lg bg-cyan/10 flex items-center justify-center text-cyan">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 16v-4M12 8h.01" />
                </svg>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-cyan mb-2">
                  What the pilot taught me
                </div>
                <p className="text-slate-300 text-base leading-relaxed">
                  The biggest friction wasn&apos;t a technical problem — it was
                  getting team managers to adopt a new tool mid-event. The
                  &ldquo;no app download&rdquo; PWA approach and the familiar role-scoped
                  interface were the two decisions that made adoption possible.
                  For v2, the priority is a smarter ride-merge algorithm that
                  factors in live location, not just hotel zone.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
