import { siteConfig } from "@/config/site";
import { RideRequestCard, DelegationCard } from "./MockUI";

export function Hero() {
  return (
    <section
      className="relative min-h-screen bg-navy overflow-hidden flex flex-col justify-center pt-[72px]"
      aria-label="Hero"
    >
      {/* Background gradient orbs */}
      <div
        className="pointer-events-none absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(0,180,216,0.35) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-10"
        style={{
          background:
            "radial-gradient(circle, rgba(0,180,216,0.5) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: copy */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-4 py-1.5 text-xs font-semibold text-cyan mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse-dot" />
              Pilot-tested · Bolzano 2026
            </div>

            <h1 className="font-display font-extrabold text-white leading-[1.07] tracking-tight text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] mb-6">
              Replace WhatsApp chaos
              <br />
              with{" "}
              <span className="text-cyan">one logistics hub</span>
              <br />
              for delegations.
            </h1>

            <p className="text-slate-400 text-lg sm:text-xl leading-relaxed max-w-lg mb-10">
              Relay gives sport event organizers a single platform to manage
              delegation transport, driver assignments, physio bookings, and
              expense tracking — from first request to final ride.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href={siteConfig.CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-cyan px-7 py-3.5 text-base font-semibold text-navy hover:bg-cyan-400 transition-colors shadow-lg shadow-cyan/20"
              >
                Book a demo
                <ArrowRightIcon />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-7 py-3.5 text-base font-semibold text-slate-300 hover:border-slate-500 hover:text-white transition-colors"
              >
                See how it works
              </a>
            </div>

            {/* Social proof line */}
            <p className="mt-8 text-slate-500 text-sm">
              Piloted with{" "}
              <span className="text-slate-300 font-medium">
                5 national delegations
              </span>{" "}
              at an international diving event.
            </p>
          </div>

          {/* Right: mock UI */}
          <div className="relative flex flex-col items-center lg:items-end gap-4" aria-hidden="true">
            {/* Top card: delegation overview */}
            <div className="w-full max-w-sm lg:translate-x-6 lg:-translate-y-2">
              <DelegationCard />
            </div>
            {/* Bottom card: ride request */}
            <div className="w-full max-w-sm lg:translate-x-0 lg:translate-y-2">
              <RideRequestCard />
            </div>
            {/* Connecting glow line */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(0,180,216,0.08) 0%, transparent 60%)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Bottom fade to next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, #F8FAFC)",
        }}
        aria-hidden="true"
      />
    </section>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}
