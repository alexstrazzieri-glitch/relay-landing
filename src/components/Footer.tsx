import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-navy border-t border-navy-700 py-10">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
          {/* Logo + copyright */}
          <div className="flex items-center gap-2.5">
            <div className="h-7 w-7 rounded-lg bg-cyan flex items-center justify-center font-display font-bold text-navy text-sm">
              R
            </div>
            <span className="text-slate-400 text-sm">
              © 2026 Relay · Alex Strazzieri
            </span>
          </div>

          {/* Contact links */}
          <nav aria-label="Footer links">
            <ul className="flex items-center gap-6" role="list">
              <li>
                <a
                  href={`mailto:${siteConfig.EMAIL}`}
                  className="text-slate-500 hover:text-slate-300 text-sm transition-colors"
                  aria-label="Email Alex Strazzieri"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 hover:text-slate-300 text-sm transition-colors"
                  aria-label="WhatsApp"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 hover:text-slate-300 text-sm transition-colors"
                  aria-label="LinkedIn"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 hover:text-slate-300 text-sm transition-colors"
                  aria-label="Book a demo call"
                >
                  Book a call
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
