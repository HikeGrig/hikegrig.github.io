"use client";

import { useRef, useState } from "react";

type T = { states: [string, string, string]; order: string; item: string; amount: string; pay: string; paying: string; paid: string; key: string; requests: string; charges: string; hint: string; same: string; again: string; rowLabel: string };

const KEY = "7f3c9a1e-…-b20417";

// One payment row shown three times: as it arrives, live (click Pay twice), and finished.
// The live copy sends a "request" per click; every request carries the same key, so only the
// first one charges. The counter can't pass 1.
function Row({ t, state, onPay, requests, charges }: { t: T; state: "new" | "paying" | "paid"; onPay?: () => void; requests?: number; charges?: number }) {
  return (
    <div data-ui className="payrow" data-state={state} role="group" aria-label={t.rowLabel}>
      <div className="min-w-0">
        <p className="font-medium">{t.order}</p>
        <p className="t-small text-muted">{t.item}</p>
      </div>
      <p className="text-right font-medium tabular-nums">{t.amount}</p>
      <div className="col-span-2 flex flex-wrap items-center justify-between gap-3">
        <p className="t-small text-muted">
          {state === "new" ? "—" : <>{t.key}: <code className="font-sans">{KEY}</code></>}
        </p>
        {onPay ? (
          <button type="button" className="btn btn-sm" onClick={onPay} disabled={state === "paid"} aria-describedby="pay-live">
            {state === "paid" ? t.paid : state === "paying" ? t.paying : t.pay}
          </button>
        ) : (
          <span className="paystamp">{state === "paid" ? t.paid : t.pay}</span>
        )}
      </div>
      {requests !== undefined && (
        <p id={onPay ? "pay-live" : undefined} className="t-small col-span-2" aria-live={onPay ? "polite" : undefined}>
          {t.requests}: <b className="tabular-nums">{requests}</b> · {t.charges}: <b className="tabular-nums">{charges}</b>
          {requests > 1 && <span className="mt-1 block text-pretty">{t.same}</span>}
        </p>
      )}
    </div>
  );
}

export default function PayStates({ t }: { t: T }) {
  const [state, setState] = useState<"new" | "paying" | "paid">("new");
  const [requests, setRequests] = useState(0);
  const charged = useRef(false);
  const [charges, setCharges] = useState(0);

  const pay = () => {
    setRequests((n) => n + 1);
    if (charged.current) return; // same Idempotency-Key: the stored first answer comes back
    charged.current = true;
    setState("paying");
    setTimeout(() => { setCharges(1); setState("paid"); }, 900);
  };
  const reset = () => { charged.current = false; setState("new"); setRequests(0); setCharges(0); };

  const words = t.states;
  return (
    <div className="grid gap-12 sm:gap-14">
      <div className="paystate"><Row t={t} state="new" /><p className="paystate-word">{words[0]}</p></div>
      <div className="paystate">
        <Row t={t} state={state} onPay={pay} requests={requests} charges={charges} />
        <p className="paystate-word">{words[1]}</p>
        <p className="t-small mt-3 flex flex-wrap items-center gap-x-4 text-muted">
          {t.hint}
          {requests > 0 && <button type="button" className="tl t-small" onClick={reset}>{t.again}</button>}
        </p>
      </div>
      <div className="paystate"><Row t={t} state="paid" requests={2} charges={1} /><p className="paystate-word">{words[2]}</p></div>
    </div>
  );
}
