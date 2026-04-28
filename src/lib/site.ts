export const SITE_URL = "https://www.d4digit.com";
export const SITE_NAME = "D4 Digit";
export const SITE_DESCRIPTION =
  "D4 Digit offers 50+ free digital tools for SEO, text, images, coding, and productivity. The best online digital tools platform trusted by 100K+ users in 2026.";

export function absoluteUrl(path = "") {
  if (!path) return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
