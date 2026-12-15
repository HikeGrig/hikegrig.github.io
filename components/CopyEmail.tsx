"use client";

import { useState } from "react";
import { EMAIL } from "./content";

// Shows the address and copies it in one click (no mail app needed).
export default function CopyEmail({ label, done, className = "" }: { label: string; done: string; className?: string }) {
  const [ok, setOk] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setOk(true);
      setTimeout(() => setOk(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };
  return (
    <button type="button" onClick={copy} className={`copybtn ${className}`} aria-label={`${label}: ${EMAIL}`}>
      <span className="break-all underline decoration-[1.5px] underline-offset-[.22em]">{EMAIL}</span>
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="shrink-0">
        {ok ? <path d="M3 8.5 6.5 12 13 4.5" strokeLinecap="round" strokeLinejoin="round" /> : <><rect x="5" y="5" width="8.5" height="8.5" /><path d="M10.5 3H2.5v8" /></>}
      </svg>
      <span role="status" aria-live="polite" className="t-small">{ok ? done : ""}</span>
    </button>
  );
}
