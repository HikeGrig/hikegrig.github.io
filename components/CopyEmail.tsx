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
      <span className="font-mono">{EMAIL}</span>
      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
        {ok ? <path d="M3 8.5 6.5 12 13 4.5" strokeLinecap="round" strokeLinejoin="round" /> : <><rect x="5" y="5" width="8.5" height="8.5" rx="1.5" /><path d="M10.5 3H4a1.5 1.5 0 0 0-1.5 1.5V11" /></>}
      </svg>
      <span role="status" aria-live="polite" className="text-xs text-accent">{ok ? done : ""}</span>
    </button>
  );
}
