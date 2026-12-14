import ActiveNav from "./ActiveNav";
import Code from "./Code";
import CommandPalette, { type Cmd } from "./CommandPalette";
import CopyEmail from "./CopyEmail";
import MobileCta from "./MobileCta";
import Pipeline from "./Pipeline";
import LotTable from "./lots/LotTable";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import ThemeToggle from "./ThemeToggle";
import { DICT, EMAIL, GITHUB, JOBS, LINKEDIN, PHONE, PHONE_HREF, SCALE, type Locale } from "./content";
import { CODE, demos } from "./demos";
import { EXTRA, type Case } from "./extra";

// The frontend demo shows its own source, read at build time.
const src = (f: string) => readFileSync(join(process.cwd(), "components/lots", f), "utf8").trimEnd();

const pct = (v: number) => `${(((v - SCALE.from) / (SCALE.to - SCALE.from)) * 100).toFixed(2)}%`;
const YEARS = [2020, 2021, 2022, 2023, 2024, 2025, 2026];

function Arrow() {
  return (
    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" className="inline-block shrink-0">
      <path d="M3.5 8.5 8.5 3.5M4 3.5h4.5V8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function Head({ id, kicker, title, intro }: { id: string; kicker?: string; title: string; intro?: string }) {
  return (
    <header className="mb-6">
      {kicker && <p className="font-mono text-xs uppercase tracking-wider text-accent">{kicker}</p>}
      <h2 id={`${id}-h`} className="mt-2 text-2xl font-semibold tracking-tight text-balance md:text-[1.75rem]">{title}</h2>
      {intro && <p className="mt-3 text-muted text-pretty">{intro}</p>}
    </header>
  );
}

function CaseBlock({ c, labels }: { c: Case; labels: { problem: string; did: string; result: string } }) {
  return (
    <dl className="case">
      <div><dt>{labels.problem}</dt><dd>{c.problem}</dd></div>
      <div><dt>{labels.did}</dt><dd>{c.did}</dd></div>
      <div><dt>{labels.result}</dt><dd className="font-medium">{c.result}</dd></div>
    </dl>
  );
}

function MobileLabel({ id, children }: { id: string; children: React.ReactNode }) {
  // section label shown only on small screens, where the side nav is hidden
  return <h2 id={id} className="mb-4 font-mono text-xs uppercase tracking-wider text-muted lg:sr-only">{children}</h2>;
}

export default function Page({ locale }: { locale: Locale }) {
  const t = DICT[locale];
  const x = EXTRA[locale];
  const d = demos(locale);
  const name = locale === "en" ? "Hayk Grigoryan" : "Айк Григорян";
  const other = locale === "en" ? { href: "/ru/", label: "RU", name: "Русский" } : { href: "/", label: "EN", name: "English" };

  const cmds: Cmd[] = [
    ...(["about", "payments", "work", "scale", "frontend", "agents", "contact"] as const).map((id, i) => ({
      id,
      label: x.cmd[(["about", "pay", "work", "scale", "front", "team", "contact"] as const)[i]],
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
      <div className="mx-auto min-h-screen max-w-6xl px-5 md:px-10 lg:flex lg:gap-16 lg:px-12">
        {/* ---------- Left: who + where to go ---------- */}
        <header id="top" className="flex flex-col pt-6 lg:sticky lg:top-0 lg:h-screen lg:w-[44%] lg:shrink-0 lg:justify-between lg:py-20">
          <div>
            <div className="flex items-center justify-between lg:hidden">
              <span className="font-mono text-xs text-muted">hikegrig.github.io</span>
              <div className="flex items-center gap-1">
                <a href={other.href} hrefLang={locale === "en" ? "ru" : "en"} title={other.name} className="iconbtn font-mono text-xs">
                  {other.label}<span className="sr-only"> · {other.name}</span>
                </a>
                <ThemeToggle label={t.theme} />
              </div>
            </div>

            <div className="mt-10 flex items-center gap-4 lg:mt-0">
              <picture>
                <source srcSet="/hayk.webp" type="image/webp" />
                <img src="/hayk.jpg" width={64} height={64} alt={locale === "en" ? "Portrait of Hayk Grigoryan" : "Фото Айка Григоряна"} className="size-16 rounded-full border border-line object-cover" />
              </picture>
              <div>
                <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{name}</h1>
                <p className="text-muted">{t.role} · PHP/Laravel · React · Vue</p>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-lg text-pretty">{x.short}</p>
            <ul className="facts mt-5 max-w-md">
              {x.facts.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <p className="mt-4 flex items-center gap-2 text-sm text-muted">
              <span className="pulse" aria-hidden="true" />
              {x.status}
            </p>
            <p className="mt-2 max-w-md text-sm text-muted text-pretty">{x.lastRole}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a className="btn btn-primary" href={`mailto:${EMAIL}`}>{t.ctaEmail}</a>
              <a className="btn btn-ghost" href="/Hayk-Grigoryan-CV.pdf" download>{t.ctaCv}</a>
            </div>
            <CopyEmail label={x.copy.label} done={x.copy.done} className="mt-2" />
            <div className="mt-10 hidden lg:block">
              <ActiveNav items={x.nav} label={x.navLabel} />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
            <a className="link" href={GITHUB} rel="me noopener">GitHub <Arrow /></a>
            <a className="link" href={LINKEDIN} rel="me noopener">LinkedIn <Arrow /></a>
            <span className="hidden lg:inline-flex"><CommandPalette items={cmds} t={x.palette} /></span>
            <span className="hidden items-center gap-1 lg:ml-auto lg:flex">
              <a href={other.href} hrefLang={locale === "en" ? "ru" : "en"} title={other.name} className="iconbtn font-mono text-xs">
                {other.label}<span className="sr-only"> · {other.name}</span>
              </a>
              <ThemeToggle label={t.theme} />
            </span>
          </div>
        </header>

        {/* ---------- Right: the work ---------- */}
        <main id="main" className="pb-28 pt-16 lg:w-[56%] lg:py-20">
          <section id="about" aria-labelledby="about-h" className="sect">
            <MobileLabel id="about-h">{x.nav[0].label}</MobileLabel>
            <h3 className="sr-only">{x.proof.title}</h3>
            <dl className="mb-4 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
              {x.proof.nums.map((n) => (
                <div key={n.l} className="grid content-start bg-bg p-4">
                  <dt className="mt-1 text-xs leading-snug text-muted text-pretty">{n.l}</dt>
                  <dd className="order-first font-mono text-2xl font-semibold tracking-tight md:text-3xl">{n.n}</dd>
                </div>
              ))}
            </dl>
            <ul className="mb-10 grid gap-2 sm:grid-cols-3">
              {x.proof.cases.map((c) => (
                <li key={c.href}>
                  <a href={c.href} className="proofcard h-full">
                    <span className="block text-sm font-semibold">{c.title} <span aria-hidden="true" className="text-accent">↓</span></span>
                    <span className="mt-1 block text-xs text-muted text-pretty">{c.line}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="grid gap-4 text-muted [&_strong]:text-fg">
              {x.about.map((p, i) => <p key={i} className="text-pretty">{p}</p>)}
            </div>
          </section>

          <section id="payments" aria-labelledby="payments-h" className="sect">
            <Head id="payments" kicker={x.pay.kicker} title={x.pay.title} />
            <CaseBlock c={x.pay.case} labels={x.caseLabels} />
            <p className="mb-6 text-muted text-pretty">{x.pay.intro}</p>
            <Pipeline nodes={d.pay.nodes} scenarios={d.pay.scenarios} ui={d.ui} name={x.pay.title} />
            <p className="my-6 text-muted text-pretty">{x.pay.outro}</p>
            <Code
              label={x.codeLabel}
              note={x.codeNote}
              files={[
                { name: "PaymentController.php", code: CODE.idempotency, lang: "php" },
                { name: "ChargePayment.php", code: CODE.job, lang: "php" },
                { name: "BankWebhook.php", code: CODE.webhook, lang: "php" },
              ]}
            />
          </section>

          <section id="work" aria-labelledby="work-h" className="sect">
            <Head id="work" title={t.expTitle} intro={t.expIntro} />
            <div className="mb-8 hidden sm:block" aria-hidden="true">
              <div className="relative h-5 font-mono text-[11px] text-muted">
                {YEARS.map((y) => (
                  <span key={y} className="absolute -translate-x-1/2" style={{ left: pct((y - 2019) * 12) }}>{y}</span>
                ))}
              </div>
              <div className="relative mt-1 h-[76px] rounded-md border border-line bg-surface">
                {YEARS.map((y) => <span key={y} className="absolute inset-y-0 w-px bg-line" style={{ left: pct((y - 2019) * 12) }} />)}
                {JOBS.map((j) => (
                  <div
                    key={j.key}
                    className={`absolute h-6 truncate rounded-sm px-2 text-[11px] font-medium leading-6 ${j.key === "pusk" ? "bg-accent text-on-accent" : "bg-fg/80 text-bg"}`}
                    style={{ left: pct(j.start), width: `calc(${pct(j.end)} - ${pct(j.start)})`, top: j.key === "global" || j.key === "pusk" ? 42 : 10 }}
                  >
                    {t.jobs[j.key].company}
                  </div>
                ))}
              </div>
            </div>
            <ol className="grid gap-2">
              {JOBS.map((j) => {
                const job = t.jobs[j.key];
                return (
                  <li key={j.key} className="job">
                    <p className="font-mono text-xs text-muted sm:pt-1">{job.dates}</p>
                    <div>
                      <h3 className="font-semibold">
                        {job.company} <span className="font-normal text-muted">· {job.note}</span>
                      </h3>
                      <p className="text-sm text-muted">{job.role}</p>
                      <p className="mt-2 text-sm font-medium text-pretty"><span aria-hidden="true" className="text-accent">→ </span>{job.proof}</p>
                      <p className="mt-1 text-sm text-muted text-pretty">{job.text}</p>
                      {job.links && (
                        <p className="flex flex-wrap gap-x-4 text-sm">
                          {job.links.map((l) => <a key={l.href} className="link" href={l.href} rel="noopener">{l.label} <Arrow /></a>)}
                        </p>
                      )}
                      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Stack">
                        {job.stack.split(" · ").map((s) => <li key={s} className="pill">{s}</li>)}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ol>
            <p className="mt-4 text-sm text-muted">{t.studio}</p>
            <a className="link mt-4 text-sm" href="/Hayk-Grigoryan-CV.pdf" download>{t.ctaCv} <Arrow /></a>
          </section>

          <section id="scale" aria-labelledby="scale-h" className="sect">
            <Head id="scale" kicker={x.scale.kicker} title={x.scale.title} />
            <CaseBlock c={x.scale.case} labels={x.caseLabels} />
            <dl className="mb-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
              <div className="bg-bg p-5">
                <dt className="sr-only">{locale === "en" ? "tenders" : "тендеров"}</dt>
                <dd className="font-mono text-4xl font-semibold tracking-tight">179k</dd>
                <dd className="text-sm text-muted">{locale === "en" ? "tenders" : "тендеров"}</dd>
              </div>
              <div className="bg-bg p-5">
                <dt className="sr-only">{locale === "en" ? "lots" : "лотов"}</dt>
                <dd className="font-mono text-4xl font-semibold tracking-tight">~2M</dd>
                <dd className="text-sm text-muted">{locale === "en" ? "lots" : "лотов"}</dd>
              </div>
            </dl>
            <ol className="mb-6 grid gap-2 text-sm">
              {x.scale.points.map((p, i) => (
                <li key={p} className="flex gap-3">
                  <span className="font-mono text-xs text-accent pt-0.5">{String(i + 1).padStart(2, "0")}</span>
                  <span>{p}</span>
                </li>
              ))}
            </ol>
            <Code label={x.codeLabel} note={x.codeNote} files={[{ name: "LotListQuery.php", code: CODE.cursor, lang: "php" }]} />
            <p className="mt-4 font-mono text-xs text-muted">Nuxt · Vue · Laravel · PostgreSQL · REST API</p>
          </section>

          <section id="frontend" aria-labelledby="frontend-h" className="sect">
            <Head id="frontend" kicker={x.front.kicker} title={x.front.title} intro={x.front.intro} />
            <LotTable ui={x.front.ui} locale={locale} />
            <ol className="my-6 grid gap-2 text-sm">
              {x.front.points.map((p, i) => (
                <li key={p} className="flex gap-3">
                  <span className="font-mono text-xs text-accent pt-0.5">{String(i + 1).padStart(2, "0")}</span>
                  <span>{p}</span>
                </li>
              ))}
            </ol>
            <p className="mb-6 text-muted text-pretty">{x.front.outro}</p>
            <Code
              label={x.codeLabel}
              note={x.front.codeNote}
              files={["useVirtualRows.ts", "data.ts", "LotTable.tsx"].map((f) => ({ name: f, code: src(f), lang: f.endsWith("x") ? "tsx" : "ts" }))}
            />
            <a className="link mt-4 text-sm" href="https://github.com/HikeGrig/hikegrig.github.io/tree/main/components/lots">{x.front.repo} <Arrow /></a>
          </section>

          <section id="agents" aria-labelledby="agents-h" className="sect">
            <Head id="agents" kicker={x.team.kicker} title={x.team.title} />
            <CaseBlock c={x.team.case} labels={x.caseLabels} />
            <p className="mb-6 text-muted text-pretty">{x.team.intro}</p>
            <Pipeline nodes={d.team.nodes} scenarios={d.team.scenarios} ui={{ ...d.ui, counter: "" }} name={x.team.title} />
            <p className="my-6 text-muted text-pretty">{x.team.outro}</p>
            <Code label={x.codeLabel} note={x.codeNote} files={[{ name: "bin/dispatch", code: CODE.dispatch, lang: "bash" }]} />
            <a className="link mt-4 text-sm" href="https://github.com/HikeGrig/ai-dev-team">{x.team.repo} <Arrow /></a>
          </section>

          <section aria-labelledby="github-h" className="sect">
            <Head id="github" title={t.ghTitle} intro={t.ghText} />
            <ul className="grid gap-2">
              {t.repos.map((r) => (
                <li key={r.name}>
                  <a href={r.href} className="job block">
                    <span className="flex items-center gap-2 font-mono text-sm font-medium">HikeGrig/{r.name} <Arrow /></span>
                    <span className="mt-1 block text-sm text-muted">{r.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="stack-h" className="sect">
            <Head id="stack" title={t.stackTitle} />
            <dl className="grid gap-4">
              {t.stack.map((s) => (
                <div key={s.group} className="grid gap-1 sm:grid-cols-[120px_1fr] sm:gap-4">
                  <dt className="font-mono text-sm text-muted">{s.group}</dt>
                  <dd className="text-sm">{s.items}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-10 font-semibold">{t.eduTitle}</h3>
            <ul className="mt-3 grid gap-3 text-sm">
              {t.edu.map((e) => (
                <li key={e.place}>
                  <p>{e.place}</p>
                  <p className="text-muted">{e.what} · {e.years}</p>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-muted">{t.langs}</p>
          </section>

          <section id="contact" aria-labelledby="contact-h" className="sect">
            <h2 id="contact-h" className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">{t.contactTitle}</h2>
            <p className="mt-3 text-muted text-pretty">{t.contactText}</p>
            <p className="mt-6">
              <a className="inline-flex min-h-11 items-center break-all font-mono text-lg underline decoration-line underline-offset-8 transition-colors duration-200 hover:decoration-accent md:text-xl" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-x-6">
              <CopyEmail label={x.copy.label} done={x.copy.done} />
              <a className="link text-sm" href="/Hayk-Grigoryan-CV.pdf" download>{t.ctaCv} <Arrow /></a>
            </div>
            <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
              <div><dt className="text-muted">{t.phone}</dt><dd><a className="link" href={PHONE_HREF}>{PHONE}</a></dd></div>
              <div><dt className="text-muted">LinkedIn</dt><dd><a className="link" href={LINKEDIN} rel="me noopener">hayk-grigoryan</a></dd></div>
              <div><dt className="text-muted">GitHub</dt><dd><a className="link" href={GITHUB} rel="me noopener">HikeGrig</a></dd></div>
            </dl>
          </section>

          <footer className="border-t border-line pt-6 text-xs text-muted">
            <p>© 2026 {name}. {t.footer}</p>
          </footer>
        </main>
      </div>
      <MobileCta t={x.mobileCta} />
    </>
  );
}
