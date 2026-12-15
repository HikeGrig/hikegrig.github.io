// Links that leave the portfolio (other sites, the CV PDF) open in a new tab.
// In-page anchors, /ru/ and / routes, mailto: and tel: stay in the same tab.
export const isExternal = (href: string) =>
  (/^https?:\/\//i.test(href) && !/^https?:\/\/hikegrig\.github\.io(\/|$)/i.test(href)) || /\.pdf$/i.test(href);

export const ext = (href: string, rel = "") =>
  isExternal(href) ? { target: "_blank", rel: `${rel} noopener noreferrer`.trim() } : {};
