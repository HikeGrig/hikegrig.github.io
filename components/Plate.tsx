"use client";

import { useEffect, useState } from "react";

type Pic = { img: string; cap: string };

// The one picture beside the column on wide screens. Each section names its picture with data-plate;
// when the section reaches the middle of the screen the picture crossfades to it (slowly, like light
// changing in a room). The project list can show a hovered project through a "plate" window event.
// data-plate="none" (the contact band) hides it. Decorative: every picture is also linked in the page.
export default function Plate({ pics }: { pics: Record<string, Pic> }) {
  const [key, setKey] = useState<string>(Object.keys(pics)[0]);
  const [over, setOver] = useState<Pic | null>(null);

  useEffect(() => {
    const secs = [...document.querySelectorAll<HTMLElement>("[data-plate]")];
    let raf = 0;
    const pick = () => {
      raf = 0;
      let k = secs[0]?.dataset.plate ?? "none";
      for (const s of secs) if (s.getBoundingClientRect().top < innerHeight * 0.5) k = s.dataset.plate ?? k;
      setKey(k);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(pick); };
    const onPlate = (e: Event) => setOver((e as CustomEvent<Pic | null>).detail);
    pick();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    addEventListener("plate", onPlate);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); removeEventListener("plate", onPlate); cancelAnimationFrame(raf); };
  }, []);

  const cur = over ?? pics[key] ?? null;
  const all = [...new Map([...Object.values(pics), ...(over ? [over] : [])].map((p) => [p.img, p])).values()];

  return (
    <div className="plate-rail" aria-hidden="true">
    <figure className="plate" data-off={cur ? undefined : ""}>
      <div className="plate-frame">
        {all.map((p, i) => (
          <img key={p.img} src={p.img} alt="" width={960} height={720} decoding="async" loading={i === 0 ? "eager" : "lazy"} data-on={cur?.img === p.img ? "" : undefined} />
        ))}
      </div>
      <figcaption>{cur?.cap}</figcaption>
    </figure>
    </div>
  );
}
