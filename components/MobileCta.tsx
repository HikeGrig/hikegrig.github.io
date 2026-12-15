"use client";

import { useEffect, useState } from "react";
import { EMAIL } from "./content";
import { ext } from "./ext";

// Phones only: past the hero, Email + CV come up when the visitor scrolls back up (looking for
// something), and get out of the way while reading down. Never over the contact block.
export default function MobileCta({ t }: { t: { email: string; cv: string; label: string } }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const top = document.getElementById("top");
    const contact = document.getElementById("contact");
    const foot = document.getElementById("foot");
    if (!top || !contact) return;
    let pastTop = false;
    let atEnd = false;
    let up = false;
    let lastY = scrollY;
    const upd = () => setShow(pastTop && !atEnd && up);
    const onScroll = () => {
      const y = scrollY;
      if (Math.abs(y - lastY) > 24) { up = y < lastY; lastY = y; upd(); }
    };
    addEventListener("scroll", onScroll, { passive: true });
    const io1 = new IntersectionObserver(([e]) => { pastTop = !e.isIntersecting; upd(); });
    const io2 = new IntersectionObserver((es) => { atEnd = es.some((e) => e.isIntersecting) || contact.getBoundingClientRect().top < innerHeight; upd(); });
    io1.observe(top);
    io2.observe(contact);
    if (foot) io2.observe(foot);
    return () => { io1.disconnect(); io2.disconnect(); removeEventListener("scroll", onScroll); };
  }, []);
  return (
    <nav aria-label={t.label} className={`mcta lg:hidden ${show ? "show" : ""}`} inert={!show}>
      <a className="btn" href={`mailto:${EMAIL}`}>{t.email}</a>
      <a className="btn btn-alt" href="/Hayk-Grigoryan-CV.pdf" {...ext("/Hayk-Grigoryan-CV.pdf")}>{t.cv}</a>
    </nav>
  );
}
