import Code from "./Code";
import { ext } from "./ext";

import CommandPalette, { type Cmd } from "./CommandPalette";
import CopyEmail from "./CopyEmail";
import PayStates from "./PayStates";
import Plate from "./Plate";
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
import { V5 } from "./v5";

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

export default function Page({ locale }: { locale: Locale }) {
  const t = DICT[locale];
  const x = EXTRA[locale];
  const v = V4[locale];
  const w = V5[locale];
  const d = demos(locale);
  const other = locale === "en" ? { href: "/ru/", label: "RU", name: "Русский" } : { href: "/", label: "EN", name: "English" };
  const otherLang = locale === "en" ? "ru" : "en";
  const CV = "/Hayk-Grigoryan-CV.pdf";

  const cmds: Cmd[] = [
    ...(["top", "work", "payments", "scale", "frontend", "agents", "contact"] as const).map((id, i) => ({
      id,
      label: x.cmd[(["about", "work", "pay", "scale", "front", "team", "contact"] as const)[i]],
      group: x.groups.go,
      href: `#${id}`,
    })),
    { id: "email", label: x.cmd.email, group: x.groups.act, action: "copy-email", hint: EMAIL },
    { id: "cv", label: x.cmd.cv, group: x.groups.act, href: CV },
    { id: "theme", label: x.cmd.theme, group: x.groups.act, action: "theme" },
    { id: "lang", label: x.cmd.lang, group: x.groups.act, href: other.href },
    { id: "github", label: x.cmd.github, group: x.groups.links, href: GITHUB, hint: "github.com/HikeGrig" },
    { id: "linkedin", label: x.cmd.linkedin, group: x.groups.links, href: LINKEDIN },
  ];

  return (
    <>
      <a href="#main" className="skip">{t.skip}</a>
      <Plate pics={w.plate} />

      {/* ---------- Hero: a plum-black band, the column's top edge at ~30% of the screen ---------- */}
      <header id="top" data-plate="top" className="band hero">
        <div className="frame flex items-center justify-between gap-4 pt-3">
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
        <div className="col hero-col">
          <h1 className="t-display">
            <span className="mask"><span>{v.name[0]}</span></span>
            <span className="mask"><span>{v.name[1]}</span></span>
          </h1>
          <p className="t-lead mt-5 font-medium">{v.stack}</p>
          <p className="mt-8 max-w-[44ch] text-pretty">{v.sentence}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
            <a className="btn btn-accent" href={`mailto:${EMAIL}`}>{t.ctaEmail}</a>
            <a className="tl font-medium" href={CV} download>{t.ctaCv}</a>
          </div>
        </div>
      </header>

      <main id="main" className="paper">
        {/* ---------- Experience: two-line blocks, every second one on a tone ---------- */}
        <section id="work" data-plate="work" aria-labelledby="work-h" className="sect col">
          <h2 id="work-h" className="t-head" {...R(0)}>{v.exp.title}</h2>
          <ol className="mt-8">
            {JOBS.map((j, n) => {
              const job = t.jobs[j.key];
              return (
                <li key={j.key} className="xp" {...R(n + 1)}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                    <h3 className="font-semibold">{job.company}</h3>
                    <p className="t-small text-muted tabular-nums">{job.dates}</p>
                  </div>
                  <p className="t-small text-muted">{job.role} · {job.note}</p>
                  <p className="mt-3 font-medium text-pretty">{job.proof}</p>
                  <p className="mt-1.5 text-pretty">{job.text}</p>
                  <p className="t-small mt-2 flex flex-wrap items-center gap-x-4 text-muted">
                    {job.links?.map((l) => <a key={l.href} className="tl font-medium text-fg" href={l.href} {...ext(l.href)}>{l.label}<Arrow /></a>)}
                    <span>{job.stack.replaceAll(" · ", ", ")}</span>
                  </p>
                </li>
              );
            })}
          </ol>
          <p className="t-small mt-6 text-muted" {...R(5)}>{v.exp.studio}</p>
        </section>

        {/* ---------- Payments: one row, three states, then the whole flow ---------- */}
        <section id="payments" data-plate="payments" aria-labelledby="payments-h" className="sect col">
          <h2 id="payments-h" className="t-head" {...R(0)}>{v.pay.title}</h2>
          <div className="mt-6 grid gap-4" {...R(1)}>
            <p className="text-pretty">{x.pay.case.problem}</p>
            <p className="text-pretty">{x.pay.case.did}</p>
          </div>
          <div className="mt-14" {...R(2)}><PayStates t={w.pay} /></div>
          <p className="mt-16 text-pretty" {...R(0)}>{x.pay.intro}</p>
          <div className="mt-6" {...R(1)}>
            <Pipeline nodes={d.pay.nodes} scenarios={d.pay.scenarios} ui={d.ui} name={v.pay.title} />
          </div>
          <p className="mt-8 text-pretty" {...R(0)}><strong className="font-semibold">{v.pay.resultLabel}. </strong>{x.pay.case.result} {x.pay.outro}</p>
          <div className="mt-6" {...R(1)}>
            <Code label={x.codeLabel} note={x.codeNote} files={[
              { name: "PaymentController.php", code: CODE.idempotency, lang: "php" },
              { name: "ChargePayment.php", code: CODE.job, lang: "php" },
              { name: "BankWebhook.php", code: CODE.webhook, lang: "php" },
            ]} />
          </div>
        </section>

        {/* ---------- iTender: what the database reads, two ways ---------- */}
        <section id="scale" data-plate="scale" aria-labelledby="scale-h" className="sect col">
          <h2 id="scale-h" className="t-head" {...R(0)}>{v.scale.title}</h2>
          <p className="mt-6 text-pretty" {...R(1)}>{x.scale.intro}</p>
          <div data-ui className="mt-8" {...R(2)}>
            <table className="reads">
              <caption className="t-small pb-3 text-left text-muted text-pretty">{w.scale.note}</caption>
              <thead><tr><th scope="col">SQL</th><th scope="col" className="text-right">{w.scale.reads}</th></tr></thead>
              <tbody>
                {w.scale.rows.map((r) => <tr key={r.q}><td><code>{r.q}</code></td><td className="text-right font-medium tabular-nums">{r.n}</td></tr>)}
              </tbody>
            </table>
          </div>
          <ul className="points mt-8" {...R(3)}>{x.scale.points.map((p) => <li key={p}>{p}</li>)}</ul>
          <p className="mt-6 text-pretty" {...R(0)}><strong className="font-semibold">{v.pay.resultLabel}. </strong>{x.scale.case.result}</p>
          <div className="mt-6" {...R(1)}><Code label={x.codeLabel} note={x.codeNote} files={[{ name: "LotListQuery.php", code: CODE.cursor, lang: "php" }]} /></div>
        </section>

        {/* ---------- Frontend: the 100k-row table ---------- */}
        <section id="frontend" data-plate="frontend" aria-labelledby="frontend-h" className="sect col">
          <h2 id="frontend-h" className="t-head" {...R(0)}>{v.front.title}</h2>
          <p className="mt-6 text-pretty" {...R(1)}>{x.front.intro}</p>
          <div className="mt-8" {...R(2)}>
            <LotTable ui={x.front.ui} locale={locale} examples={v.front.examples} tryLabel={v.front.tryLabel} />
          </div>
          <ul className="points mt-10" {...R(0)}>{x.front.points.map((p) => <li key={p}>{p}</li>)}</ul>
          <p className="mt-6 text-pretty" {...R(1)}>{x.front.outro}</p>
          <a className="tl mt-2 font-medium" href={LOTS_SRC} {...ext(LOTS_SRC)} {...R(2)}>{x.front.repo}<Arrow /></a>
          <div className="mt-6" {...R(3)}>
            <Code label={x.codeLabel} note={x.front.codeNote} files={["useVirtualRows.ts", "data.ts", "LotTable.tsx"].map((f) => ({ name: f, code: src(f), lang: f.endsWith("x") ? "tsx" : "ts" }))} />
          </div>
        </section>

        {/* ---------- AI agents ---------- */}
        <section id="agents" data-plate="agents" aria-labelledby="agents-h" className="sect col">
          <h2 id="agents-h" className="t-head" {...R(0)}>{v.team.title}</h2>
          <p className="t-lead mt-6 text-pretty" {...R(1)}>{v.team.statement}</p>
          <p className="mt-4 text-pretty" {...R(2)}>{x.team.case.did}</p>
          <div className="mt-8" {...R(3)}>
            <Pipeline nodes={d.team.nodes} scenarios={d.team.scenarios} ui={{ ...d.ui, counter: "" }} name={v.team.title} />
          </div>
          <p className="mt-8 text-pretty" {...R(0)}>{x.team.outro}</p>
          <p className="mt-4 text-pretty" {...R(1)}><strong className="font-semibold">{v.pay.resultLabel}. </strong>{x.team.case.result}</p>
          <a className="tl mt-2 font-medium" href={TEAM_SRC} {...ext(TEAM_SRC)}>{x.team.repo}<Arrow /></a>
          <div className="mt-6" {...R(2)}><Code label={x.codeLabel} note={x.codeNote} files={[{ name: "bin/dispatch", code: CODE.dispatch, lang: "bash" }]} /></div>
        </section>

        {/* ---------- Things you can open: a quiet ledger ---------- */}
        <section id="projects" aria-labelledby="projects-h" className="sect col">
          <h2 id="projects-h" className="t-head" {...R(0)}>{v.ledger.title}</h2>
          <div className="mt-6" {...R(1)}><Ledger items={v.ledger.items} /></div>
        </section>

        {/* ---------- About: a short letter ---------- */}
        <section id="about" data-plate="about" aria-labelledby="about-h" className="sect col">
          <h2 id="about-h" className="t-head" {...R(0)}>{w.letter.title}</h2>
          <img src="/hayk-portrait.webp" alt="" width={600} height={750} loading="lazy" decoding="async" className="mt-8 size-11 rounded-full object-cover object-top" {...R(1)} />
          <div className="mt-7 grid gap-5" {...R(2)}>{w.letter.body.map((b) => <p key={b} className="text-pretty">{b}</p>)}</div>
          <p className="t-lead mt-8 font-medium" {...R(3)}>{v.name[0]}</p>
          <p className="t-small text-muted">{w.letter.role}</p>
        </section>

        {/* ---------- Stack, languages, education ---------- */}
        <section id="stack" aria-labelledby="stack-h" className="sect col pb-[var(--gap)]">
          <h2 id="stack-h" className="t-head" {...R(0)}>{v.rows.title}</h2>
          <dl className="rows mt-8" {...R(1)}>
            {t.stack.map((s) => <div key={s.group}><dt className="font-medium">{s.group}</dt><dd className="text-pretty">{s.items}</dd></div>)}
          </dl>
          <h3 className="t-lead mt-12 font-medium" {...R(2)}>{v.rows.langTitle}</h3>
          <dl className="rows mt-4" {...R(3)}>
            {v.rows.langs.map((l) => <div key={l.k}><dt className="font-medium">{l.k}</dt><dd>{l.v}</dd></div>)}
          </dl>
          <h3 className="t-lead mt-12 font-medium" {...R(4)}>{v.rows.eduTitle}</h3>
          <dl className="rows mt-4" {...R(5)}>
            {t.edu.map((e) => <div key={e.place}><dt className="font-medium">{e.place}</dt><dd>{e.what} · <span className="text-muted">{e.years}</span></dd></div>)}
          </dl>
        </section>
      </main>

      {/* ---------- Contact and footer: the closing plum-black band ---------- */}
      <section id="contact" data-plate="none" aria-labelledby="contact-h" className="band">
        <div className="col contact">
          <h2 id="contact-h" className="sr-only">{w.contact.title}</h2>
          <p className="t-state text-pretty">{w.contact.sentence}</p>
          <div className="contact-row">
            <img src="/hayk-portrait.webp" alt={w.letter.portraitAlt} width={600} height={750} loading="lazy" decoding="async" className="contact-pic" />
            <div className="grid content-start gap-1">
              <p className="t-lead font-medium">{w.contact.question}</p>
              <CopyEmail label={x.copy.label} done={x.copy.done} />
              <a className="tl font-medium" href={LINKEDIN} {...ext(LINKEDIN, "me")}>{w.contact.linkedin}</a>
              <a className="tl font-medium" href={GITHUB} {...ext(GITHUB, "me")}>{w.contact.github}</a>
            </div>
          </div>
          <p className="t-small mt-6 flex flex-wrap gap-x-5 text-[var(--band-muted)]">
            <span>{w.contact.place}</span>
            <a className="tl !min-h-0 text-[var(--band-fg)]" href={PHONE_HREF}>{PHONE}</a>
            <a className="tl !min-h-0 text-[var(--band-fg)]" href={CV} download>{t.ctaCv}</a>
          </p>
        </div>
        <footer id="foot" className="frame foot">
          <p>{w.footer.what}</p>
          <p className="flex flex-wrap gap-x-6">
            <a className="tl" href={GITHUB} {...ext(GITHUB, "me")}>GitHub</a>
            <a className="tl" href={LINKEDIN} {...ext(LINKEDIN, "me")}>LinkedIn</a>
            <a className="tl" href={other.href} hrefLang={otherLang}>{other.name}</a>
            <a className="tl" href="#top">{v.footer.top} ↑</a>
          </p>
          <p className="sm:text-right">{w.footer.legal}</p>
        </footer>
      </section>
      <MobileCta t={x.mobileCta} />
    </>
  );
}
