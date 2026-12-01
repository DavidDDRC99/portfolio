/** Site-wide constants. Update `url` once the final domain is known. */
export const site = {
  name: "David Domínguez Ruiz",
  // Default matches the Cloudflare Pages project name in wrangler.toml; override with NEXT_PUBLIC_SITE_URL for a custom domain.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://david-dominguez-portfolio.pages.dev",
  description:
    "Physicist and MSc Meteorology student. Climate data analysis, scientific computing, and the software and infrastructure I build along the way.",
};

/** Tutoring profile on tusclasesparticulares.com, linked from /classes/. */
export const tutoringProfileUrl = "https://www.tusclasesparticulares.com/profesores/david-dominguez-ruiz7687244.htm";

export const nav = [
  { path: "/", key: "home" },
  { path: "/classes/", key: "lessons" },
  { path: "/about/", key: "about" },
  { path: "/projects/", key: "projects" },
  { path: "/applications/", key: "applications" },
  { path: "/contact/", key: "contact" },
] as const;
