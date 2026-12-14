"use client";

import { useEffect, useState } from "react";
import { EMAIL } from "./content";

// Phones only: once the intro header scrolls away, keep Email + CV one tap away.
// Hides again near the contact section so it never covers the real contact block.
export default function MobileCta({ t }: { t: { email: string; cv: string; label: string } }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const top = document.getElementById("top");
    const contact = document.getElementById("contact");
    if (!top || !contact) return;
    let pastTop = false;
    let atContact = false;
    const upd = () => setShow(pastTop && !atContact);
    const io1 = new IntersectionObserver(([e]) => { pastTop = !e.isIntersecting; upd(); });
    const io2 = new IntersectionObserver(([e]) => { atContact = e.isIntersecting; upd(); });
    io1.observe(top);
    io2.observe(contact);
    return () => { io1.disconnect(); io2.disconnect(); };
  }, []);
  return (
    <nav aria-label={t.label} className={`mcta lg:hidden ${show ? "show" : ""}`} inert={!show}>
      <a className="btn btn-primary flex-1" href={`mailto:${EMAIL}`}>{t.email}</a>
      <a className="btn btn-ghost flex-1 bg-bg" href="/Hayk-Grigoryan-CV.pdf" download>{t.cv}</a>
    </nav>
  );
}
