"use client";

import { useEffect, useRef, useState } from "react";

export type PNode = { id: string; label: string; sub: string };
export type PEvent = { at: string; text: string; tone?: "ok" | "warn" | "err"; status?: string; count?: number };
export type PScenario = { id: string; label: string; events: PEvent[] };
export type PUi = { run: string; again: string; scenarios: string; status: string; counter: string; log: string; idle: string };

const STEP_MS = 850;

export default function Pipeline({ nodes, scenarios, ui, name }: { nodes: PNode[]; scenarios: PScenario[]; ui: PUi; name: string }) {
  const [sid, setSid] = useState(scenarios[0].id);
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const sc = scenarios.find((s) => s.id === sid)!;
  const shown = step < 0 ? [] : sc.events.slice(0, step + 1);

  useEffect(() => {
    if (!running) return;
    if (step >= sc.events.length - 1) {
      setRunning(false);
      return;
    }
    const t = setTimeout(() => setStep((s) => s + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [running, step, sc.events.length]);

  // keep the newest log line in view without scrolling the page
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [step]);

  const start = (id = sid) => {
    setSid(id);
    setStep(0);
    setRunning(true);
  };

  const active = running || step >= 0 ? shown[shown.length - 1]?.at : undefined;
  const visited = new Set(shown.map((e) => e.at));
  const status = [...shown].reverse().find((e) => e.status)?.status;
  const count = [...shown].reverse().find((e) => e.count !== undefined)?.count;
  const lastTone = shown[shown.length - 1]?.tone;
  const done = !running && step >= sc.events.length - 1;

  return (
    <div data-ui className="demo bg-surface p-4 sm:p-6">
      <div role="group" aria-label={ui.scenarios} className="flex flex-wrap gap-2">
        {scenarios.map((s) => (
          <button key={s.id} type="button" onClick={() => start(s.id)} aria-pressed={s.id === sid} className="chip">
            {s.label}
          </button>
        ))}
      </div>

      <ol className="mt-5 grid grid-cols-2 gap-1.5 sm:grid-cols-4" aria-label={name}>
        {nodes.map((n) => {
          const state = n.id === active ? "active" : visited.has(n.id) ? "done" : "idle";
          return (
            <li key={n.id} data-state={state} data-tone={n.id === active ? lastTone : undefined} className="node">
              <span className="block text-[15px] font-semibold leading-tight">{n.label}</span>
              <code className="block truncate text-[13px] text-muted">{n.sub}</code>
            </li>
          );
        })}
        <li className="node result" aria-live="polite">
          <span className="text-[13px] opacity-80">{ui.status}</span>
          <code className="block text-[15px] font-semibold" data-status={status ?? "idle"}>{status ?? "—"}</code>
          {ui.counter && (
            <span className="block text-[13px] opacity-80">
              {ui.counter}: <b className="text-[15px]">{count ?? 0}</b>
            </span>
          )}
        </li>
      </ol>

      <div className="mt-4 flex justify-end">
        <button type="button" className="btn" onClick={() => start()} disabled={running}>
          {done ? ui.again : ui.run}
        </button>
      </div>

      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label={ui.log}
        className="mt-3 h-44 overflow-y-auto bg-[#1d1413] p-3 text-[15px] leading-relaxed text-[#efe5df]"
      >
        <ol>
          {shown.length === 0 && <li className="text-[#b9aca6]">{ui.idle}</li>}
          {shown.map((e, i) => (
            <li key={i} className="logline" data-tone={e.tone}>
              <span className="text-[#b9aca6]">{nodes.find((n) => n.id === e.at)?.label.toLowerCase()} › </span>
              {e.text}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
