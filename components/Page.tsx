import Code from "./Code";
import { ext } from "./ext";

import CommandPalette, { type Cmd } from "./CommandPalette";
import CopyEmail from "./CopyEmail";
import HireForm from "./HireForm";
import Ledger from "./Ledger";
import MobileCta from "./MobileCta";
import Pipeline from "./Pipeline";
import LotTable from "./lots/LotTable";
import ThemeToggle from "./ThemeToggle";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { DICT, EMAIL, GITHUB, JOBS, LINKEDIN, PHONE, PHONE_HREF, type Locale } from "./content";
import { CODE, demos } from "./demos";
import { EXTRA } from "./extra";
import { V4 } from "./v4";

const LOTS_SRC = "https://github.com/HikeGrig/hikegrig.github.io/tree/main/components/lots";
const TEAM_SRC = "https://github.com/HikeGrig/ai-dev-team";

// The frontend demo shows its own source, read at build time.
const src = (f: string) => readFileSync(join(process.cwd(), "components/lots", f), "utf8").trimEnd();

// Parts of a section rise in one after another as it enters (see riseScript in Shell).
const R = (i: number) => ({ "data-rise": "", style: { "--i": i } as React.CSSProperties });

function Arrow() {
  return (
    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" className="ml-1.5 inline-block shrink-0">
      <path d="M3 9 9 3M3.5 3H9v5.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function Spec({ glyph, cap, tone, size }: { glyph: string; cap: string; tone: string; size: string }) {
  return (
    <figure className={`spec ${tone}`}>
      <figcaption className="max-w-[32ch] text-[1.0625rem] leading-snug text-pretty">{cap}</figcaption>
      <span aria-hidden="true" className="spec-glyph" style={{ fontSize: size }}>{glyph}</span>
    </figure>
  );
}

export default function Page({ locale }: { locale: Locale }) {
  const t = DICT[locale];
  const x = EXTRA[locale];
  const v = V4[locale];
  const d = demos(locale);
  const other = locale === "en" ? { href: "/ru/", label: "RU", name: "Русский" } : { href: "/", label: "EN", name: "English" };
  const otherLang = locale === "en" ? "ru" : "en";

  const cmds: Cmd[] = [
    ...(["top", "work", "payments", "scale", "frontend", "agents", "contact"] as const).map((id, i) => ({
      id,
      label: x.cmd[(["about", "work", "pay", "scale", "front", "team", "contact"] as const)[i]],
      group: x.groups.go,
      href: `#${id}`,
    })),
    { id: "email", label: x.cmd.email, group: x.groups.act, action: "copy-email", hint: EMAIL },
    { id: "cv", label: x.cmd.cv, group: x.groups.act, href: "/Hayk-Grigoryan-CV.pdf" },
    { id: "theme", label: x.cmd.theme, group: x.groups.act, action: "theme" },
    { id: "lang", label: x.cmd.lang, group: x.groups.act, href: other.href },
    { id: "github", label: x.cmd.github, group: x.groups.links, href: GITHUB, hint: "github.com/HikeGrig" },
    { id: "linkedin", label: x.cmd.linkedin, group: x.groups.links, href: LINKEDIN },
  ];

  return (
    <>
      <a href="#main" className="skip">{t.skip}</a>

      {/* ---------- 1. Hero: one red field, the name and the stack as the statement ---------- */}
      <header id="top" className="field-red frame flex min-h-[92svh] flex-col pb-7 pt-3 sm:pb-9">
        <div className="flex items-center justify-between gap-4">
          <a href="#top" className="inline-flex min-h-11 items-center text-[15px] font-semibold">HikeGrig</a>
          <nav aria-label={x.navLabel} className="topnav -mr-2 flex items-center">
            <a href="#work" className="max-sm:!hidden">{v.links.work}</a>
            <a href="#payments" className="max-sm:!hidden">{v.links.demos}</a>
            <a href="#contact">{v.links.contact}</a>
            <a href={other.href} hrefLang={otherLang} lang={otherLang} title={other.name}>
              {other.label}<span className="sr-only"> · {other.name}</span>
            </a>
            <ThemeToggle label={t.theme} />
            <span className="max-lg:hidden"><CommandPalette items={cmds} t={x.palette} /></span>
          </nav>
        </div>

        <h1 className="t-display mt-[14svh] sm:mt-[12svh]">
          <span className="mask"><span>{v.name[0]}</span></span>
          <span className="mask"><span>{v.name[1]}</span></span>
        </h1>
        <p className="t-lead mt-5 font-medium sm:mt-7">{v.stack}</p>

        <div className="mt-auto flex flex-col gap-7 pt-12 sm:flex-row sm:items-end sm:justify-between">
          <p className="t-lead max-w-[40ch] text-pretty">{v.sentence}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a className="btn" href={`mailto:${EMAIL}`}>{t.ctaEmail}</a>
            <a className="tl font-medium" href="/Hayk-Grigoryan-CV.pdf" download>{t.ctaCv}</a>
          </div>
        </div>
      </header>

      <main id="main">
        {/* ---------- 2. Experience: a lineless table ---------- */}
        <section id="work" aria-labelledby="work-h" className="sect frame">
          <h2 id="work-h" className="t-head max-w-[14ch]" {...R(0)}>{v.exp.title}</h2>
          <ol className="mt-12">
            {JOBS.map((j, n) => {
              const job = t.jobs[j.key];
              return (
                <li key={j.key} className="xp-row" {...R(n + 1)}>
                  <p className="t-small text-muted pt-1">{job.dates}</p>
                  <div>
                    <h3 className="t-lead font-bold">{job.company}</h3>
                    <p className="t-small mt-1 text-muted">{job.role} · {job.note}</p>
                  </div>
                  <div className="max-w-[62ch]">
                    <p className="font-semibold text-pretty">{job.proof}</p>
                    <p className="mt-1.5 text-pretty">{job.text}</p>
                  </div>
                  <div className="t-small">
                    {job.links && (
                      <p className="flex flex-wrap gap-x-4">
                        {job.links.map((l) => <a key={l.href} className="tl font-medium" href={l.href} {...ext(l.href)}>{l.label}<Arrow /></a>)}
                      </p>
                    )}
                    <p className="text-muted">{job.stack.replaceAll(" · ", ", ")}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between" {...R(5)}>
            <p className="t-small text-muted">{v.exp.studio}</p>
            <a className="tl t-small font-medium" href="/Hayk-Grigoryan-CV.pdf" download>{t.ctaCv}<Arrow /></a>
          </div>
        </section>

        {/* ---------- 3. Payments: two giant numbers compared ---------- */}
        <section id="payments" aria-labelledby="payments-h" className="sect frame">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
            <h2 id="payments-h" className="t-head max-w-[12ch]" {...R(0)}>{v.pay.title}</h2>
            <div className="grid max-w-[62ch] gap-4 lg:pt-3" {...R(1)}>
              <p className="text-pretty">{x.pay.case.problem}</p>
              <p className="text-pretty">{x.pay.case.did}</p>
              <p className="text-pretty">{x.pay.intro}</p>
            </div>
          </div>
          <div className="mt-14 grid gap-1.5 sm:grid-cols-2">
            <div {...R(2)}><Spec glyph={v.pay.a.glyph} cap={v.pay.a.cap} tone="spec-a" size="clamp(9rem, 26vw, 24rem)" /></div>
            <div {...R(3)}><Spec glyph={v.pay.b.glyph} cap={v.pay.b.cap} tone="spec-b" size="clamp(9rem, 26vw, 24rem)" /></div>
          </div>
          <div className="mt-1.5" {...R(4)}>
            <Pipeline nodes={d.pay.nodes} scenarios={d.pay.scenarios} ui={d.ui} name={v.pay.title} />
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16">
            <p className="max-w-[52ch] text-pretty" {...R(0)}>
              <strong className="font-semibold">{v.pay.resultLabel}. </strong>{x.pay.case.result} {x.pay.outro}
            </p>
            <div {...R(1)}>
              <Code
                label={x.codeLabel}
                note={x.codeNote}
                files={[
                  { name: "PaymentController.php", code: CODE.idempotency, lang: "php" },
                  { name: "ChargePayment.php", code: CODE.job, lang: "php" },
                  { name: "BankWebhook.php", code: CODE.webhook, lang: "php" },
                ]}
              />
            </div>
          </div>
        </section>

        {/* ---------- 4. iTender: two giant words compared ---------- */}
        <section id="scale" aria-labelledby="scale-h" className="sect frame">
          <h2 id="scale-h" className="t-head lg:ml-[50%] lg:pl-8" {...R(0)}>{v.scale.title}</h2>
          <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="grid content-start gap-1.5">
              <div {...R(1)}><Spec glyph={v.scale.a.glyph} cap={v.scale.a.cap} tone="spec-c" size="min(17vw, 11.4vw + 4rem, 10.25rem)" /></div>
              <div {...R(2)}><Spec glyph={v.scale.b.glyph} cap={v.scale.b.cap} tone="spec-d" size="min(17vw, 11.4vw + 4rem, 10.25rem)" /></div>
            </div>
            <div className="grid content-start gap-6" {...R(3)}>
              <p className="t-lead text-pretty">{x.scale.intro}</p>
              <ul className="grid gap-2.5">
                {x.scale.points.map((p) => (
                  <li key={p} className="bg-surface px-4 py-3 text-pretty">{p}</li>
                ))}
              </ul>
              <p className="text-pretty"><strong className="font-semibold">{v.pay.resultLabel}. </strong>{x.scale.case.result}</p>
              <Code label={x.codeLabel} note={x.codeNote} files={[{ name: "LotListQuery.php", code: CODE.cursor, lang: "php" }]} />
            </div>
          </div>
        </section>

        {/* ---------- 5. Frontend: a headline you can type into ---------- */}
        <section id="frontend" aria-labelledby="frontend-h" className="sect frame">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
            <h2 id="frontend-h" className="t-head" {...R(0)}>{v.front.title}</h2>
            <p className="max-w-[60ch] text-pretty" {...R(1)}>{x.front.intro}</p>
          </div>
          <div className="mt-12" {...R(2)}>
            <LotTable ui={x.front.ui} locale={locale} examples={v.front.examples} tryLabel={v.front.tryLabel} />
          </div>
          <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16">
            <div className="grid content-start gap-5" {...R(0)}>
              <ul className="grid gap-2.5">
                {x.front.points.map((p) => <li key={p} className="bg-surface px-4 py-3 text-pretty">{p}</li>)}
              </ul>
              <p className="text-pretty">{x.front.outro}</p>
              <a className="tl font-medium" href={LOTS_SRC} {...ext(LOTS_SRC)}>{x.front.repo}<Arrow /></a>
            </div>
            <div {...R(1)}>
              <Code
                label={x.codeLabel}
                note={x.front.codeNote}
                files={["useVirtualRows.ts", "data.ts", "LotTable.tsx"].map((f) => ({ name: f, code: src(f), lang: f.endsWith("x") ? "tsx" : "ts" }))}
              />
            </div>
          </div>
        </section>

        {/* ---------- 6. AI agents: a statement in the right half ---------- */}
        <section id="agents" aria-labelledby="agents-h" className="sect frame">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
            <h2 id="agents-h" className="t-head max-w-[13ch]" {...R(0)}>{v.team.title}</h2>
            <div className="grid content-start gap-6" {...R(1)}>
              <p className="t-lead font-medium text-pretty">{v.team.statement}</p>
              <p className="max-w-[60ch] text-pretty">{x.team.case.did}</p>
              {locale === "en" && <a className="tl w-fit font-medium" href="/ai-agent-setup/">Case study: AI agent setup<Arrow /></a>}
            </div>
          </div>
          <div className="mt-14" {...R(2)}>
            <Pipeline nodes={d.team.nodes} scenarios={d.team.scenarios} ui={{ ...d.ui, counter: "" }} name={v.team.title} />
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16">
            <div className="grid content-start gap-4" {...R(0)}>
              <p className="text-pretty">{x.team.outro}</p>
              <p className="text-pretty"><strong className="font-semibold">{v.pay.resultLabel}. </strong>{x.team.case.result}</p>
              <a className="tl font-medium" href={TEAM_SRC} {...ext(TEAM_SRC)}>{x.team.repo}<Arrow /></a>
            </div>
            <div {...R(1)}>
              <Code label={x.codeLabel} note={x.codeNote} files={[{ name: "bin/dispatch", code: CODE.dispatch, lang: "bash" }]} />
            </div>
          </div>
        </section>

        {/* ---------- 7. Projects ledger with a side preview ---------- */}
        <section id="projects" aria-labelledby="projects-h" className="sect frame">
          <h2 id="projects-h" className="t-head" {...R(0)}>{v.ledger.title}</h2>
          <div className="mt-10" {...R(1)}>
            <Ledger items={v.ledger.items} />
          </div>
        </section>

        {/* ---------- 8. Two-ended rows: stack, languages, education ---------- */}
        <section id="stack" aria-labelledby="stack-h" className="sect frame">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
            <h2 id="stack-h" className="t-head max-w-[10ch]" {...R(0)}>{v.rows.title}</h2>
            <div className="grid gap-12" {...R(1)}>
              <dl>
                {t.stack.map((s) => (
                  <div key={s.group} className="ends">
                    <dt className="font-semibold">{s.group}</dt>
                    <dd className="max-w-[44ch] text-pretty sm:text-right">{s.items}</dd>
                  </div>
                ))}
              </dl>
              <div>
                <h3 className="t-lead font-bold">{v.rows.langTitle}</h3>
                <dl className="mt-3">
                  {v.rows.langs.map((l) => (
                    <div key={l.k} className="ends"><dt className="font-semibold">{l.k}</dt><dd>{l.v}</dd></div>
                  ))}
                </dl>
              </div>
              <div>
                <h3 className="t-lead font-bold">{v.rows.eduTitle}</h3>
                <dl className="mt-3">
                  {t.edu.map((e) => (
                    <div key={e.place} className="ends">
                      <dt className="max-w-[40ch]"><span className="font-semibold">{e.place}</span><br />{e.what}</dt>
                      <dd className="text-muted">{e.years}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- 9. Contact: one field, a small avatar ---------- */}
        <section id="contact" aria-labelledby="contact-h" className="sect frame pb-[var(--gap)]">
          <div className="grid gap-12">
            <div className="grid max-w-[48rem] content-start gap-8">
              <div className="flex items-center gap-4" {...R(0)}>
                <img src="/hayk-portrait.webp" width={56} height={56} alt={v.contact.portraitAlt} loading="lazy" decoding="async" className="size-14 shrink-0 object-cover object-[50%_20%]" />
                <h2 id="contact-h" className="t-head max-w-[20ch]">{v.contact.title}</h2>
              </div>
              <p className="t-lead max-w-[40ch] text-pretty" {...R(1)}>{v.contact.text}</p>
              <div {...R(2)}><HireForm t={v.contact} /></div>
              <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2" {...R(3)}>
                <div className="sm:col-span-2"><dt className="t-small text-muted">Email</dt><dd className="font-medium"><CopyEmail label={x.copy.label} done={x.copy.done} /></dd></div>
                <div><dt className="t-small text-muted">{v.contact.phone}</dt><dd><a className="tl font-medium" href={PHONE_HREF}>{PHONE}</a></dd></div>
                <div><dt className="t-small text-muted">CV</dt><dd><a className="tl font-medium" href="/Hayk-Grigoryan-CV.pdf" download>{t.ctaCv}</a></dd></div>
                <div><dt className="t-small text-muted">LinkedIn</dt><dd><a className="tl font-medium" href={LINKEDIN} {...ext(LINKEDIN, "me")}>hayk-grigoryan</a></dd></div>
                <div><dt className="t-small text-muted">GitHub</dt><dd><a className="tl font-medium" href={GITHUB} {...ext(GITHUB, "me")}>HikeGrig</a></dd></div>
              </dl>
            </div>
          </div>
        </section>
      </main>

      {/* ---------- 10. Footer: red field, the name cut by the bottom edge ---------- */}
      <footer id="foot" className="field-red frame overflow-hidden pt-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
          <div className="grid content-start gap-1">
            <a className="t-sub break-all underline decoration-2 underline-offset-[.15em] transition-[text-decoration-thickness] hover:decoration-[5px]" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a className="t-sub w-fit underline decoration-2 underline-offset-[.15em] transition-[text-decoration-thickness] hover:decoration-[5px]" href={PHONE_HREF}>{PHONE}</a>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {v.footer.cols.map((c) => (
              <div key={c.title}>
                <p className="t-small font-semibold">{c.title}</p>
                <ul className="mt-2">
                  {c.links.map((l) => (
                    <li key={l.href}><a className="tl t-small" href={l.href} {...ext(l.href, l.href.startsWith("http") ? "me" : "")} download={l.href.endsWith(".pdf") || undefined}>{l.label}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="t-small mt-14 flex flex-wrap items-center justify-between gap-4">
          <p>{v.footer.legal}</p>
          <a className="tl" href="#top">{v.footer.top} ↑</a>
        </div>
        <p aria-hidden="true" className="footname mt-6 text-[12.8vw]">{v.name[0]}</p>
      </footer>
      <MobileCta t={x.mobileCta} />
    </>
  );
}
