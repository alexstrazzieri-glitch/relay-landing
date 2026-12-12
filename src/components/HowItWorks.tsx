import { FadeIn } from "./FadeIn";

const steps = [
  {
    num: "01",
    title: "Teams submit ride requests",
    body: "Team managers log into Relay and submit requests with pickup location, time, and headcount. No WhatsApp threads, no emails — one clear form.",
  },
  {
    num: "02",
    title: "Organizers consolidate & merge",
    body: "The event admin sees all pending requests grouped by hotel and time window. Nearby requests can be merged into shared rides — fuller vans move first (vans hold 9).",
  },
  {
    num: "03",
    title: "Drivers get clear assignments",
    body: "Each driver receives their schedule: van, route, passenger list, exact pickup times. Assignments update live if anything changes.",
  },
  {
    num: "04",
    title: "Everyone sees live status",
    body: "Ride confirmed → van dispatched → passengers picked up. Team managers track their delegation in real time; organizers have a full-event status board.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-white py-24 lg:py-32"
      aria-labelledby="how-it-works-heading"
    >
      <div className="mx-auto max-w-4xl px-6">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="inline-block rounded-full bg-cyan/10 px-4 py-1.5 text-xs font-semibold text-cyan uppercase tracking-wider mb-4">
              How it works
            </span>
            <h2
              id="how-it-works-heading"
              className="font-display font-extrabold text-slate-900 text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight tracking-tight"
            >
              From scattered messages
              <br />
              to a coordinated event.
            </h2>
          </div>
        </FadeIn>

        {/* Timeline */}
        <ol className="relative" aria-label="How Relay works steps">
          {/* Vertical line */}
          <div
            className="absolute left-6 sm:left-8 top-6 bottom-6 w-0.5 bg-slate-100"
            aria-hidden="true"
          />

          <div className="space-y-10">
            {steps.map((step, i) => (
              <FadeIn key={step.num} delay={i * 110}>
                <li className="relative flex gap-6 sm:gap-10">
                  {/* Circle node */}
                  <div className="relative z-10 shrink-0 flex flex-col items-center">
                    <div className="h-12 w-12 sm:h-16 sm:w-16 rounded-full border-2 border-cyan bg-white flex items-center justify-center shadow-sm">
                      <span className="font-display font-black text-cyan text-sm sm:text-base leading-none">
                        {step.num}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="pb-2 pt-1 sm:pt-3 flex-1 min-w-0">
                    <h3 className="font-display font-bold text-slate-900 text-lg sm:text-xl mb-2 leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-slate-500 leading-relaxed text-sm sm:text-base">
                      {step.body}
                    </p>
                  </div>
                </li>
              </FadeIn>
            ))}
          </div>
        </ol>
      </div>
    </section>
  );
}
