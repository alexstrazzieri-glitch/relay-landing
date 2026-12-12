import { siteConfig } from "@/config/site";
import { FadeIn } from "./FadeIn";

const techStack = [
  { name: "Next.js 15", color: "#000000" },
  { name: "TypeScript", color: "#3178C6" },
  { name: "Supabase", color: "#3ECF8E" },
  { name: "PostgreSQL", color: "#336791" },
  { name: "Tailwind CSS", color: "#06B6D4" },
  { name: "Vercel", color: "#000000" },
];

export function BuiltBy() {
  return (
    <section
      id="built-by"
      className="bg-white py-24 lg:py-32"
      aria-labelledby="built-by-heading"
    >
      <div className="mx-auto max-w-4xl px-6">
        <FadeIn>
          <div className="text-center mb-14">
            <span className="inline-block rounded-full bg-cyan/10 px-4 py-1.5 text-xs font-semibold text-cyan uppercase tracking-wider mb-4">
              Built by
            </span>
          </div>
        </FadeIn>

        <FadeIn delay={80}>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-0">
              {/* Photo + name column */}
              <div className="md:col-span-2 p-8 md:p-10 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-slate-200 bg-white">
                {/* Photo placeholder */}
                <div
                  className="h-24 w-24 rounded-full bg-slate-100 border-2 border-slate-200 mb-4 flex items-center justify-center overflow-hidden"
                  aria-label="Alex Strazzieri photo placeholder"
                >
                  {/* Replace this div with an <Image> tag once you have a real photo */}
                  <span className="font-display font-bold text-2xl text-slate-400">
                    AS
                  </span>
                </div>
                <div className="text-center">
                  <div className="font-display font-bold text-slate-900 text-lg">
                    Alex Strazzieri
                  </div>
                  <div className="text-slate-500 text-sm mt-1">
                    Designer, Engineer & Founder
                  </div>
                </div>
                <a
                  href={siteConfig.LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-colors"
                  aria-label="Alex Strazzieri on LinkedIn"
                >
                  <LinkedInIcon />
                  LinkedIn
                </a>
              </div>

              {/* Bio column */}
              <div className="md:col-span-3 p-8 md:p-10 flex flex-col justify-between gap-8">
                <div>
                  <h2
                    id="built-by-heading"
                    className="font-display font-extrabold text-slate-900 text-2xl sm:text-3xl leading-snug tracking-tight mb-5"
                  >
                    One person.
                    <br />
                    Zero shortcuts.
                  </h2>
                  <div className="space-y-3 text-slate-600 text-base leading-relaxed">
                    <p>
                      I&apos;m Alex — Italian, trilingual (IT/EN/ES), and studying
                      Applied Information Systems & Data Analytics. I spent two
                      years in front-office and delegation coordination roles at
                      international aquatics events, which is exactly where the
                      WhatsApp chaos I described came from.
                    </p>
                    <p>
                      Relay is my answer to that problem: I designed the
                      product, wrote every line of code, and ran it live. It&apos;s
                      a former collegiate soccer player&apos;s attempt to bring
                      actual software thinking to the world of sport event
                      operations.
                    </p>
                  </div>
                </div>

                {/* Tech stack */}
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                    Tech stack
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {techStack.map((t) => (
                      <span
                        key={t.name}
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600"
                      >
                        <span
                          className="h-2 w-2 rounded-full shrink-0"
                          style={{ background: t.color }}
                          aria-hidden="true"
                        />
                        {t.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function LinkedInIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}
