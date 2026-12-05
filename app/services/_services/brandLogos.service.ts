import type { Brand } from "@/app/services/_types/brand.types";
/** Clean vector platform logos (24×24), used in the platform sections and on the 3D hero coins. */

export const brandSvg: Record<Brand, string> = {
  linkedin:
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="22" height="22" rx="5" fill="#0A66C2"/><circle cx="7.1" cy="6.9" r="1.75" fill="#fff"/><rect x="5.6" y="9.6" width="3" height="9.4" fill="#fff"/><path fill="#fff" d="M10.6 9.6h2.9v1.35c.55-.95 1.7-1.65 3.25-1.65 2.75 0 3.55 1.8 3.55 4.4V19h-3v-4.8c0-1.25-.35-2.3-1.7-2.3-1.45 0-2.05 1.05-2.05 2.4V19h-2.95z"/></svg>',
  facebook:
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="svFbG" x1="0" y1="0" x2=".6" y2=".6"><stop offset="0" stop-color="#3b6fd8"/><stop offset="1" stop-color="#0038c0"/></linearGradient></defs><rect x="1" y="1" width="22" height="22" rx="5" fill="url(#svFbG)"/><path fill="#fff" d="M15.9 23v-8.3h2.75l.42-3.25H15.9V9.4c0-.94.27-1.58 1.62-1.58h1.72V4.9c-.3-.04-1.32-.13-2.5-.13-2.48 0-4.18 1.5-4.18 4.29v2.39H9.75v3.25h2.81V23z"/></svg>',
  instagram:
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="svIgG" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#ffd600"/><stop offset=".3" stop-color="#ff7a00"/><stop offset=".6" stop-color="#ff0069"/><stop offset=".85" stop-color="#d300c5"/><stop offset="1" stop-color="#7638fa"/></linearGradient></defs><rect x="1" y="1" width="22" height="22" rx="6" fill="url(#svIgG)"/><rect x="5.2" y="5.2" width="13.6" height="13.6" rx="4.1" fill="none" stroke="#fff" stroke-width="1.9"/><circle cx="12" cy="12" r="3.3" fill="none" stroke="#fff" stroke-width="1.9"/><circle cx="16.15" cy="7.85" r="1.05" fill="#fff"/></svg>',
  x:
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="11" fill="#111"/><path fill="#fff" d="M15.9 6.3h1.75L8.1 17.7H6.35z"/><path fill="#fff" d="M6.3 6.3h4.35l7.05 11.4h-4.35z"/><path fill="#111" d="M8.15 7.25h1.95l5.85 9.5h-1.95z"/></svg>',
  youtube:
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect x="1.5" y="5.5" width="21" height="13" rx="4" fill="#FF0000"/><path fill="#fff" d="M10 9.1v5.8l5-2.9z"/></svg>',
};

/** Detects the platform from a section title such as "Instagram Marketing" or "Facebook Advertising". */
export function brandOf(title: string): Brand | null {
  const t = title.toLowerCase();
  if (t.startsWith("linkedin")) return "linkedin";
  if (t.startsWith("facebook")) return "facebook";
  if (t.startsWith("instagram")) return "instagram";
  if (t.startsWith("x ")) return "x";
  if (t.startsWith("youtube")) return "youtube";
  return null;
}

export const brandDataUrl = (b: Brand) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(brandSvg[b])}`;
