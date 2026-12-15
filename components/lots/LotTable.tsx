"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { REGIONS, makeLots, query, type Cat, type Lot, type Sort, type SortKey } from "./data";
import { useVirtualRows } from "./useVirtualRows";

export type LotUi = {
  search: string;
  placeholder: string;
  cats: Record<Cat | "all", string>;
  cols: { lot: string; cat: string; price: string; due: string };
  sortBy: string;
  stats: string; // {shown} {total} {ms} {dom}
  empty: string;
  loading: string;
  table: string;
  hint: string;
};

const N = 100_000;
const fill = (t: string, v: Record<string, string>) => t.replace(/\{(\w+)\}/g, (_, k) => v[k]);
const ROW = 52;
const VIEW = 416;

export default function LotTable({ ui, locale, examples = [], tryLabel = "" }: { ui: LotUi; locale: "en" | "ru"; examples?: string[]; tryLabel?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const [lots, setLots] = useState<Lot[] | null>(null);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Cat | "all">("all");
  const [sort, setSort] = useState<Sort>(null);
  const dq = useDeferredValue(q); // typing stays instant; filtering catches up
  const typing = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  // The example buttons type their query into the box, one letter at a time.
  const typeIn = (text: string) => {
    clearInterval(typing.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setQ(text); return; }
    let n = 0;
    setQ("");
    typing.current = setInterval(() => {
      n += 1;
      setQ(text.slice(0, n));
      if (n >= text.length) clearInterval(typing.current);
    }, 45);
  };
  useEffect(() => () => clearInterval(typing.current), []);

  // Build the data only when the demo gets near the screen: no cost on first load.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setLots(makeLots(N, locale === "ru")); io.disconnect(); }
    }, { rootMargin: "600px" });
    io.observe(el);
    return () => io.disconnect();
  }, [locale]);

  // "/" jumps to the search box, like on GitHub.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key !== "/" || e.metaKey || e.ctrlKey || t.closest("input, textarea, [contenteditable], dialog")) return;
      const r = box.current?.getBoundingClientRect();
      if (!r || r.bottom < 0 || r.top > innerHeight) return; // only while the demo is on screen
      e.preventDefault();
      searchRef.current?.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  const { rows, ms } = useMemo(() => {
    if (!lots) return { rows: [] as number[], ms: 0 };
    const t = performance.now();
    const rows = query(lots, dq, cat, sort);
    return { rows, ms: performance.now() - t };
  }, [lots, dq, cat, sort]);

  useEffect(() => { scroller.current?.scrollTo({ top: 0 }); }, [dq, cat, sort]);

  const v = useVirtualRows(rows.length, ROW, VIEW);
  const nf = useMemo(() => new Intl.NumberFormat(locale === "ru" ? "ru-RU" : "en-US"), [locale]);
  const cf = useMemo(() => new Intl.NumberFormat(locale === "ru" ? "ru-RU" : "en-US", { notation: "compact", maximumFractionDigits: 1 }), [locale]);
  const df = useMemo(() => new Intl.DateTimeFormat(locale === "ru" ? "ru-RU" : "en-GB", { day: "numeric", month: "short", timeZone: "UTC" }), [locale]);
  const due = (d: number) => df.format(Date.UTC(2027, 0, 1 + d));

  const toggle = (key: SortKey) =>
    setSort((s) => (!s || s.key !== key ? { key, dir: key === "price" ? -1 : 1 } : s.dir === (key === "price" ? -1 : 1) ? { key, dir: s.dir === 1 ? -1 : 1 } : null));
  const ariaSort = (key: SortKey) => (sort?.key === key ? (sort.dir === 1 ? "ascending" : "descending") : "none");
  const arrow = (key: SortKey) => (sort?.key === key ? (sort.dir === 1 ? "↑" : "↓") : "↕");

  const visible = rows.slice(v.first, v.last);
  const cols = "grid grid-cols-[minmax(0,1fr)_4.5rem_3.75rem] sm:grid-cols-[minmax(0,1fr)_6rem_8rem_5.5rem] items-center gap-3";

  return (
    <div ref={box} data-ui className="demo">
      <label className="block">
        <span className="sr-only">{ui.search}</span>
        <input
          ref={searchRef}
          type="search"
          value={q}
          onChange={(e) => { clearInterval(typing.current); setQ(e.target.value); }}
          placeholder={ui.placeholder}
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="search"
          className="lot-big"
        />
      </label>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {examples.length > 0 && <span className="mr-1 text-[15px] text-muted">{tryLabel}:</span>}
        {examples.map((e) => (
          <button key={e} type="button" className="chip" onClick={() => typeIn(e)}>{e}</button>
        ))}
        <div className="flex flex-wrap items-center gap-2 max-sm:w-full sm:ml-auto">
          <span className="hidden text-[15px] text-muted sm:inline">{ui.cols.cat}:</span>
          <div role="group" aria-label={ui.cols.cat} className="flex flex-wrap gap-2">
            {(["all", "goods", "works", "services"] as const).map((c) => (
              <button key={c} type="button" className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{ui.cats[c]}</button>
            ))}
          </div>
        </div>
      </div>

      <p role="status" className="mt-4 min-h-6 text-[15px] text-muted">
        {lots ? fill(ui.stats, { shown: nf.format(rows.length), total: nf.format(N), ms: ms < 1 ? "<1" : ms.toFixed(0), dom: String(visible.length) }) : ui.loading}
      </p>

      <div className="relative mt-2 overflow-hidden bg-bg text-[15px]">
        <div
          ref={scroller}
          onScroll={v.onScroll}
          tabIndex={0}
          role="table"
          aria-label={`${ui.table}. ${ui.hint}`}
          aria-rowcount={rows.length + 1}
          className="lot-scroll overflow-y-auto overscroll-contain"
          style={{ height: VIEW }}
        >
          <div role="rowgroup" className="sticky top-0 z-10 bg-fg text-bg">
            <div role="row" aria-rowindex={1} className={`${cols} px-3 text-[13px]`}>
              <span role="columnheader" className="py-2.5">{ui.cols.lot}</span>
              <span role="columnheader" className="hidden py-2.5 sm:block">{ui.cols.cat}</span>
              <span role="columnheader" aria-sort={ariaSort("price")} className="text-right">
                <button type="button" className="sortbtn ml-auto" onClick={() => toggle("price")} aria-label={`${ui.sortBy}: ${ui.cols.price}`}>
                  {ui.cols.price} <span aria-hidden="true">{arrow("price")}</span>
                </button>
              </span>
              <span role="columnheader" aria-sort={ariaSort("due")} className="text-right">
                <button type="button" className="sortbtn ml-auto" onClick={() => toggle("due")} aria-label={`${ui.sortBy}: ${ui.cols.due}`}>
                  {ui.cols.due} <span aria-hidden="true">{arrow("due")}</span>
                </button>
              </span>
            </div>
          </div>

          <div role="rowgroup" style={{ height: v.total, position: "relative" }}>
            {visible.map((li, k) => {
              const l = lots![li];
              const i = v.first + k;
              return (
                <div key={l.id} role="row" aria-rowindex={i + 2} className={`${cols} lot-row absolute inset-x-0 px-3`} style={{ top: v.offset(i), height: ROW }} data-odd={i % 2 ? "" : undefined}>
                  <span role="cell" className="min-w-0">
                    <span className="block truncate">{l.title}</span>
                    <span className="block truncate text-[13px] text-muted tabular-nums">#{l.id} · {REGIONS[l.region][locale === "ru" ? 1 : 0]}</span>
                  </span>
                  <span role="cell" className="hidden text-[13px] text-muted sm:block">{ui.cats[l.cat]}</span>
                  <span role="cell" className="text-right text-[13px] tabular-nums sm:text-[15px]">
                    <span className="sm:hidden" aria-hidden="true">{cf.format(l.price)}</span>
                    <span className="max-sm:sr-only">{nf.format(l.price)}</span>
                  </span>
                  <span role="cell" className="text-right text-[13px] tabular-nums sm:text-[15px]">{due(l.due)}</span>
                </div>
              );
            })}
          </div>
        </div>
        {lots && rows.length === 0 && <p className="absolute inset-x-0 top-24 p-6 text-center text-muted">{ui.empty}</p>}
      </div>
    </div>
  );
}
