"use client";

import { useState } from "react";
import { ext } from "./ext";

type Item = { name: string; href: string; what: string; when: string; img: string; alt: string };

// Rows of things you can open. On wide screens the hovered (or focused) row shows its screenshot
// in the panel beside the list. On phones the first three carry their picture above the row.
export default function Ledger({ items }: { items: Item[] }) {
  const [on, setOn] = useState(0);
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16">
      <ul>
        {items.map((it, i) => (
          <li key={it.href} onMouseEnter={() => setOn(i)}>
            {i < 3 && (
              <img src={it.img} alt="" width={960} height={720} loading="lazy" decoding="async" className="mt-6 aspect-[4/3] w-full object-cover object-top lg:hidden" />
            )}
            <a href={it.href} {...ext(it.href)} className="ledger-row" onFocus={() => setOn(i)}>
              <span className="ledger-name t-sub">
                {it.name}
                <svg aria-hidden="true" width="0.5em" height="0.5em" viewBox="0 0 12 12" className="ml-2 inline-block align-baseline">
                  <path d="M3 9 9 3M3.5 3H9v5.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </span>
              <span className="text-pretty">{it.what}</span>
              <span className="t-small text-muted lg:text-right">{it.when}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="relative hidden aspect-[4/3] self-start bg-surface lg:sticky lg:top-8 lg:block" aria-hidden="true">
        {items.map((it, i) => (
          <img key={it.img} src={it.img} alt="" width={960} height={720} loading="lazy" decoding="async" className="ledger-pic" data-on={i === on ? "" : undefined} />
        ))}
      </div>
    </div>
  );
}
