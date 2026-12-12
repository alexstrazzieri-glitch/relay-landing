import { siteConfig } from "@/config/site";
import { FadeIn } from "./FadeIn";

export function Contact() {
  return (
    <section
      id="contact"
      className="bg-navy-900 py-24 lg:py-32 relative overflow-hidden"
      aria-labelledby="contact-heading"
    >
      {/* Background glow */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-64 rounded-full opacity-10"
        style={{
          background:
            "radial-gradient(ellipse, rgba(0,180,216,0.6) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <FadeIn>
          <span className="inline-block rounded-full border border-cyan/30 bg-cyan/10 px-4 py-1.5 text-xs font-semibold text-cyan uppercase tracking-wider mb-6">
            Get in touch
          </span>
          <h2
            id="contact-heading"
            className="font-display font-extrabold text-white text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight mb-5"
          >
            Ready to bring order
            <br />
            to delegation logistics?
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
            If you&apos;re organizing a sport event, or if you&apos;re a
            recruiter or professor who wants to know more — drop me an email.
            No sales deck, just a direct conversation.
          </p>
        </FadeIn>

        <FadeIn delay={120}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
            {/* Primary CTA */}
            <a
              href={siteConfig.MAILTO_URL}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-cyan px-8 py-4 text-base font-semibold text-navy hover:bg-cyan-400 transition-colors shadow-lg shadow-cyan/20"
              aria-label="Send Alex Strazzieri an email about Relay"
            >
              <MailIcon />
              Get in touch
            </a>

            {/* LinkedIn */}
            <a
              href={siteConfig.LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-slate-700 px-8 py-4 text-base font-semibold text-slate-300 hover:border-slate-500 hover:text-white transition-colors"
              aria-label="Alex Strazzieri on LinkedIn"
            >
              <LinkedInSmallIcon />
              LinkedIn
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={200}>
          <p className="text-slate-600 text-sm">
            {siteConfig.EMAIL}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

function MailIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function LinkedInSmallIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}
