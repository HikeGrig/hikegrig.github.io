"use client";

import { useEffect, useState } from "react";

export default function ActiveNav({ items, label }: { items: { id: string; label: string }[]; label: string }) {
  const [active, setActive] = useState(items[0].id);
  useEffect(() => {
    const seen = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
        const best = [...seen.entries()].sort((a, b) => b[1] - a[1])[0];
        if (best && best[1] > 0) setActive(best[0]);
      },
      { rootMargin: "-20% 0px -45% 0px", threshold: [0, 0.1, 0.3, 0.6] },
    );
    items.forEach((it) => {
      const el = document.getElementById(it.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);
  return (
    <nav aria-label={label} className="hidden lg:block">
      <ul className="grid gap-1">
        {items.map((it) => (
          <li key={it.id}>
            <a href={`#${it.id}`} className="sidenav" aria-current={active === it.id ? "true" : undefined}>
              <span className="sidenav-line" aria-hidden="true" />
              {it.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
