"use client";

import { useState } from "react";
import { ext } from "./ext";

type Item = { name: string; href: string; what: string; when: string; img: string; alt: string };

// A quiet ledger: one row per thing you can open, three fixed starts, no lines. Hovering or focusing a
// row keeps it in full ink, softens the others and shows its screenshot in the picture plate beside the
// column (wide screens). On phones the first three carry their picture above the row.
export default function Ledger({ items }: { items: Item[] }) {
  const [on, setOn] = useState<number | null>(null);
  const show = (i: number | null) => {
    setOn(i);
    dispatchEvent(new CustomEvent("plate", { detail: i === null ? null : { img: items[i].img, cap: items[i].name } }));
  };
  return (
    <ul className="ledger" data-dim={on === null ? undefined : ""} onMouseLeave={() => show(null)}>
      {items.map((it, i) => (
        <li key={it.href} onMouseEnter={() => show(i)} data-on={on === i ? "" : undefined}>
          {i < 3 && (
            <img src={it.img} alt={it.alt} width={960} height={720} loading="lazy" decoding="async" className="mb-3 mt-5 aspect-[16/10] w-full object-cover object-top xl:hidden" />
          )}
          <a href={it.href} {...ext(it.href)} className="ledger-row" onFocus={() => show(i)} onBlur={() => show(null)}>
            <span className="font-medium">{it.name}</span>
            <span className="ledger-what">{it.what}</span>
            <span className="ledger-when">{it.when}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
