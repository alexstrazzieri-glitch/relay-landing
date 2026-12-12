import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.SITE_URL),
  title: {
    default: `${siteConfig.SITE_NAME} — Delegation Logistics for Sport Events`,
    template: `%s | ${siteConfig.SITE_NAME}`,
  },
  description: siteConfig.SITE_DESCRIPTION,
  keywords: [
    "sport event logistics",
    "delegation management",
    "event organizing committee",
    "ride request software",
    "sport event SaaS",
    "delegation transport",
  ],
  authors: [{ name: "Alex Strazzieri", url: siteConfig.LINKEDIN_URL }],
  creator: "Alex Strazzieri",
  openGraph: {
    type: "website",
    url: siteConfig.SITE_URL,
    title: `${siteConfig.SITE_NAME} — Delegation Logistics for Sport Events`,
    description: siteConfig.SITE_DESCRIPTION,
    siteName: siteConfig.SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.SITE_NAME} — Delegation Logistics for Sport Events`,
    description: siteConfig.SITE_DESCRIPTION,
    creator: "@alexstrazzieri",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full`}
    >
      <body className="min-h-full antialiased bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
