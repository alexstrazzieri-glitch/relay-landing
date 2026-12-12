const EMAIL = "alex.strazzieri@gmail.com";

export const siteConfig = {
  MAILTO_URL: `mailto:${EMAIL}?subject=${encodeURIComponent("Relay – inquiry")}`,
  LINKEDIN_URL: "https://www.linkedin.com/in/alex-strazzieri-543174259",
  EMAIL,
  SITE_URL: "https://relay-landing-lovat.vercel.app",
  SITE_NAME: "Relay",
  SITE_DESCRIPTION:
    "Replace WhatsApp chaos with one delegation logistics hub. Relay manages ride requests, driver assignments, physio bookings, and expense tracking for sport event organizers.",
} as const;
