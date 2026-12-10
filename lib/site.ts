export const siteConfig = {
  name: "AlAinI",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.alaini.ae",
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "cs@alaini.ae",
} as const;
