import {
  Van,
  UserCheck,
  HeartPulse,
  Receipt,
  ShieldCheck,
  Languages,
  Smartphone,
} from "lucide-react";
import { FadeIn } from "./FadeIn";

const features = [
  {
    icon: <Van size={22} aria-hidden="true" />,
    title: "Transport & Rides",
    body: "Team managers submit ride requests with pickup location, time, and headcount. Nearby requests are merged into shared rides — fuller vans move first.",
  },
  {
    icon: <UserCheck size={22} aria-hidden="true" />,
    title: "Driver Management",
    body: "Assign drivers to rides, track their availability and vehicle capacity. Drivers see a clean schedule with route details and passenger lists.",
  },
  {
    icon: <HeartPulse size={22} aria-hidden="true" />,
    title: "Physio Booking",
    body: "Delegations book physio appointments through the same interface. Physios see their calendar and can mark sessions as complete.",
  },
  {
    icon: <Receipt size={22} aria-hidden="true" />,
    title: "Expense Tracking",
    body: "Per-team expense tracking with itemized records. Event admins get a consolidated view of all delegation costs for final reporting.",
  },
  {
    icon: <ShieldCheck size={22} aria-hidden="true" />,
    title: "Credentials",
    body: "Role-based access for event admins, team managers, drivers, and physios. Each user sees only what they need — no shared passwords, no over-exposure.",
  },
  {
    icon: <Languages size={22} aria-hidden="true" />,
    title: "Multi-language",
    body: "Interface available in multiple languages so drivers and team managers can use Relay in their native language, reducing friction across delegations.",
  },
  {
    icon: <Smartphone size={22} aria-hidden="true" />,
    title: "Installable PWA",
    body: "Relay installs as a Progressive Web App on any phone — no App Store, no QR code, no extra step. Works on iOS and Android, online and offline.",
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="bg-slate-50 py-24 lg:py-32"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <div className="text-center mb-14">
            <span className="inline-block rounded-full bg-slate-200 px-4 py-1.5 text-xs font-semibold text-slate-600 uppercase tracking-wider mb-4">
              Features
            </span>
            <h2
              id="features-heading"
              className="font-display font-extrabold text-slate-900 text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight tracking-tight"
            >
              Everything an event committee needs.
              <br />
              Nothing it doesn&apos;t.
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <FadeIn key={f.title} delay={i * 60}>
              <article className="rounded-2xl bg-white border border-slate-200 p-6 h-full flex flex-col hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
                  {f.icon}
                </div>
                <h3 className="font-display font-bold text-slate-900 text-base mb-2">
                  {f.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed flex-1">
                  {f.body}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
