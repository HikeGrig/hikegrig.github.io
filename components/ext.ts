// Links that leave the portfolio (other sites) open in a new tab.
// In-page anchors, /ru/ and / routes, mailto:, tel: and the CV download stay as they are.
export const isExternal = (href: string) =>
  (/^https?:\/\//i.test(href) && !/^https?:\/\/hikegrig\.github\.io(\/|$)/i.test(href));

export const ext = (href: string, rel = "") =>
  isExternal(href) ? { target: "_blank", rel: `${rel} noopener noreferrer`.trim() } : {};
