"use client";

import { useState } from "react";
import { EMAIL } from "./content";

// One field. Opens the visitor's mail app with the company and role in the subject.
export default function HireForm({ t }: { t: { field: string; placeholder: string; send: string; subject: string } }) {
  const [v, setV] = useState("");
  const href = `mailto:${EMAIL}?subject=${encodeURIComponent(v.trim() ? `${t.subject}: ${v.trim()}` : t.subject)}`;
  return (
    <form
      action={`mailto:${EMAIL}`}
      onSubmit={(e) => { e.preventDefault(); location.href = href; }}
      className="flex flex-col gap-3 sm:flex-row"
    >
      <label className="flex-1">
        <span className="t-small mb-2 block">{t.field}</span>
        <input name="subject" value={v} onChange={(e) => setV(e.target.value)} placeholder={t.placeholder} autoComplete="organization" className="bigfield" />
      </label>
      <button type="submit" className="btn min-h-16 sm:self-end">{t.send}</button>
    </form>
  );
}
