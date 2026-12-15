"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { isExternal } from "./ext";

export type Cmd = { id: string; label: string; group: string; href?: string; action?: "copy-email" | "theme"; hint?: string };

export default function CommandPalette({ items, t }: { items: Cmd[]; t: { open: string; placeholder: string; empty: string; copied: string; title: string } }) {
  const ref = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const [mac, setMac] = useState(true);
  const [toast, setToast] = useState("");

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? items.filter((i) => (i.id + " " + i.label + " " + i.group).toLowerCase().includes(s)) : items;
  }, [q, items]);

  const open = () => {
    setQ("");
    setSel(0);
    ref.current?.showModal();
    requestAnimationFrame(() => input.current?.focus());
  };

  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform));
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (ref.current?.open) ref.current.close();
        else open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const run = async (c: Cmd | undefined) => {
    if (!c) return;
    ref.current?.close();
    if (c.action === "copy-email") {
      try {
        await navigator.clipboard.writeText("hike.grigoryan@gmail.com");
        setToast(t.copied);
        setTimeout(() => setToast(""), 2000);
      } catch {
        location.href = "mailto:hike.grigoryan@gmail.com";
      }
    } else if (c.action === "theme") {
      const dark = !document.documentElement.classList.contains("dark");
      document.documentElement.classList.toggle("dark", dark);
      try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {}
    } else if (c.href) {
      if (c.href.startsWith("#")) document.querySelector(c.href)?.scrollIntoView({ behavior: "smooth" });
      else if (isExternal(c.href)) window.open(c.href, "_blank", "noopener,noreferrer");
      else if (/\.pdf$/i.test(c.href)) { const a = document.createElement("a"); a.href = c.href; a.download = ""; a.click(); }
      else location.href = c.href;
    }
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, list.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    else if (e.key === "Enter") { e.preventDefault(); run(list[sel]); }
  };

  return (
    <>
      <button type="button" onClick={open} className="kbd-btn" aria-keyshortcuts="Control+K Meta+K" aria-label={t.open} title={t.open}>
        <kbd className="font-sans">{mac ? "⌘" : "Ctrl "}K</kbd>
      </button>
      <dialog ref={ref} aria-label={t.title} data-ui className="palette" onClick={(e) => e.target === ref.current && ref.current?.close()}>
        <div onKeyDown={onKey}>
          <input
            ref={input}
            value={q}
            onChange={(e) => { setQ(e.target.value); setSel(0); }}
            placeholder={t.placeholder}
            aria-label={t.placeholder}
            role="combobox"
            aria-expanded="true"
            aria-controls="cmd-list"
            aria-activedescendant={list[sel] ? `cmd-${list[sel].id}` : undefined}
            className="w-full bg-surface px-4 py-4 text-base outline-none placeholder:text-muted"
          />
          <ul id="cmd-list" role="listbox" className="max-h-80 overflow-y-auto p-2">
            {list.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">{t.empty}</li>}
            {list.map((c, n) => (
              <li
                key={c.id}
                id={`cmd-${c.id}`}
                role="option"
                aria-selected={n === sel}
                onMouseMove={() => setSel(n)}
                onClick={() => run(c)}
                className="cmd"
              >
                <span>{c.label}</span>
                <span className="text-[13px] text-muted">{c.hint ?? c.group}</span>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
      <div role="status" aria-live="polite" className={`toast ${toast ? "show" : ""}`}>{toast}</div>
    </>
  );
}
