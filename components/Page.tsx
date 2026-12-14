import { DICT, EMAIL, GITHUB, JOBS, LINKEDIN, PHONE, PHONE_HREF, SCALE, type Locale } from "./content";
import ThemeToggle from "./ThemeToggle";

const pct = (v: number) => `${(((v - SCALE.from) / (SCALE.to - SCALE.from)) * 100).toFixed(2)}%`;
const YEARS = [2020, 2021, 2022, 2023, 2024, 2025, 2026];

function Arrow() {
  return (
    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" className="inline-block shrink-0">
      <path d="M3.5 8.5 8.5 3.5M4 3.5h4.5V8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function SectionHead({ id, title, intro }: { id: string; title: string; intro?: string }) {
  return (
    <div className="mb-8 md:mb-12">
      <h2 id={id} className="text-2xl md:text-3xl font-semibold tracking-tight text-balance scroll-mt-24">
        {title}
      </h2>
      {intro && <p className="mt-3 text-muted max-w-xl text-pretty">{intro}</p>}
    </div>
  );
}

export default function Page({ locale }: { locale: Locale }) {
  const t = DICT[locale];
  const other = locale === "en" ? { href: "/ru/", label: "RU", name: "Русский" } : { href: "/", label: "EN", name: "English" };

  return (
    <>
      <a href="#main" className="skip">{t.skip}</a>
      <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur">
        <div className="wrap flex h-14 items-center justify-between gap-4">
          <a href={locale === "en" ? "/" : "/ru/"} className="font-semibold tracking-tight rounded-sm">
            {locale === "en" ? "Hayk Grigoryan" : "Айк Григорян"}
          </a>
          <nav aria-label={locale === "en" ? "Sections" : "Разделы"} className="hidden md:flex gap-6 text-sm text-muted">
            <a className="navlink" href="#work">{t.nav.work}</a>
            <a className="navlink" href="#cases">{t.nav.cases}</a>
            <a className="navlink" href="#stack">{t.nav.stack}</a>
            <a className="navlink" href="#contact">{t.nav.contact}</a>
          </nav>
          <div className="flex items-center gap-1">
            <a href={other.href} hrefLang={locale === "en" ? "ru" : "en"} lang={locale === "en" ? "ru" : "en"} title={other.name} className="iconbtn font-mono text-xs">
              {other.label}<span className="sr-only"> · {other.name}</span>
            </a>
            <ThemeToggle label={t.theme} />
          </div>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section className="wrap pt-12 pb-16 md:pt-24 md:pb-24" aria-labelledby="hero-title">
          <div className="flex flex-col-reverse gap-8 md:flex-row md:items-center md:justify-between md:gap-16">
            <div className="max-w-2xl">
              <p className="font-mono text-sm text-accent">{t.role}</p>
              <h1 id="hero-title" className="mt-3 text-4xl md:text-6xl font-semibold tracking-tight text-balance">
                {locale === "en" ? "Hayk Grigoryan" : "Айк Григорян"}
              </h1>
              <p className="mt-5 text-lg md:text-xl text-pretty">{t.lead}</p>
              <p className="mt-4 font-mono text-sm text-muted">PHP/Laravel · React/Next.js · Vue/Nuxt</p>
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                {t.meta.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a className="btn btn-primary" href={`mailto:${EMAIL}`}>{t.ctaEmail}</a>
                <a className="btn btn-ghost" href="/Hayk-Grigoryan-CV.pdf" download>{t.ctaCv}</a>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                <li><a className="link" href={GITHUB} rel="me noopener">GitHub <Arrow /></a></li>
                <li><a className="link" href={LINKEDIN} rel="me noopener">LinkedIn <Arrow /></a></li>
                <li><a className="link" href={PHONE_HREF}>{PHONE}</a></li>
              </ul>
            </div>
            <picture className="shrink-0">
              <source srcSet="/hayk.webp" type="image/webp" />
              <img
                src="/hayk.jpg"
                width={160}
                height={160}
                alt={locale === "en" ? "Portrait of Hayk Grigoryan" : "Фото Айка Григоряна"}
                className="size-28 md:size-40 rounded-full border border-line object-cover"
                fetchPriority="high"
              />
            </picture>
          </div>
        </section>

        {/* Experience */}
        <section className="border-t border-line py-16 md:py-24" aria-labelledby="work">
          <div className="wrap">
            <SectionHead id="work" title={t.expTitle} intro={t.expIntro} />

            {/* Year scale: shows the employers on one line, gaps and overlaps included */}
            <div className="mb-12 hidden sm:block" aria-hidden="true">
              <div className="relative h-5 font-mono text-xs text-muted">
                {YEARS.map((y) => (
                  <span key={y} className="absolute -translate-x-1/2" style={{ left: pct((y - 2019) * 12) }}>
                    {y}
                  </span>
                ))}
              </div>
              <div className="relative mt-2 h-[88px] rounded-md border border-line bg-surface">
                {YEARS.map((y) => (
                  <span key={y} className="absolute inset-y-0 w-px bg-line" style={{ left: pct((y - 2019) * 12) }} />
                ))}
                {JOBS.map((j) => (
                  <div
                    key={j.key}
                    className={`absolute h-6 rounded-sm px-2 text-xs leading-6 font-medium truncate ${j.key === "pusk" ? "bg-accent text-on-accent" : "bg-fg/80 text-bg"}`}
                    style={{ left: pct(j.start), width: `calc(${pct(j.end)} - ${pct(j.start)})`, top: j.key === "global" || j.key === "pusk" ? 48 : 16 }}
                  >
                    {t.jobs[j.key].company}
                  </div>
                ))}
              </div>
            </div>

            <ol className="grid gap-10 md:gap-12">
              {JOBS.map((j) => {
                const job = t.jobs[j.key];
                return (
                  <li key={j.key} className="grid gap-2 md:grid-cols-[220px_1fr] md:gap-12">
                    <p className="font-mono text-sm text-muted md:pt-1">{job.dates}</p>
                    <div>
                      <h3 className="text-lg font-semibold">
                        {job.company} <span className="font-normal text-muted">· {job.note}</span>
                      </h3>
                      <p className="text-sm text-muted">{job.role}</p>
                      <p className="mt-3 max-w-2xl text-pretty">{job.text}</p>
                      <p className="mt-3 font-mono text-xs text-muted">{job.stack}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
            <p className="mt-10 text-sm text-muted md:pl-[268px]">{t.studio}</p>
          </div>
        </section>

        {/* Case studies */}
        <section className="border-t border-line py-16 md:py-24" aria-labelledby="cases">
          <div className="wrap">
            <SectionHead id="cases" title={t.casesTitle} />
            <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line">
              {t.cases.map((c) => (
                <article key={c.title} className="grid gap-6 bg-bg p-6 md:grid-cols-[1fr_1.4fr] md:gap-12 md:p-10">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-accent">{c.tag}</p>
                    <h3 className="mt-2 text-xl md:text-2xl font-semibold tracking-tight text-balance">{c.title}</h3>
                    {c.fact && (
                      <dl className="mt-6 flex gap-8">
                        {c.fact.map((f) => (
                          <div key={f.l}>
                            <dt className="sr-only">{f.l}</dt>
                            <dd className="font-mono text-3xl md:text-4xl font-semibold tracking-tight">{f.n}</dd>
                            <dd className="text-sm text-muted">{f.l}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                  <div>
                    <p className="text-pretty">{c.text}</p>
                    <p className="mt-3 text-muted text-pretty">{c.did}</p>
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Stack">
                      {c.stack.map((s) => (
                        <li key={s} className="rounded border border-line px-2 py-0.5 font-mono text-xs text-muted">{s}</li>
                      ))}
                    </ul>
                    {c.link && (
                      <a className="link mt-5 inline-flex items-center gap-1 text-sm" href={c.link.href}>
                        {c.link.label} <Arrow />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Stack + GitHub + education */}
        <section className="border-t border-line py-16 md:py-24" aria-labelledby="stack">
          <div className="wrap grid gap-16 md:grid-cols-2 md:gap-12">
            <div>
              <SectionHead id="stack" title={t.stackTitle} />
              <dl className="grid gap-5">
                {t.stack.map((s) => (
                  <div key={s.group} className="grid gap-1 sm:grid-cols-[130px_1fr] sm:gap-4">
                    <dt className="font-mono text-sm text-muted">{s.group}</dt>
                    <dd>{s.items}</dd>
                  </div>
                ))}
              </dl>
              <h3 className="mt-12 text-lg font-semibold">{t.eduTitle}</h3>
              <ul className="mt-4 grid gap-4">
                {t.edu.map((e) => (
                  <li key={e.place}>
                    <p>{e.place}</p>
                    <p className="text-sm text-muted">{e.what} · {e.years}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-muted">{t.langs}</p>
            </div>
            <div>
              <SectionHead id="github" title={t.ghTitle} intro={t.ghText} />
              <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line">
                {t.repos.map((r) => (
                  <li key={r.name} className="bg-bg">
                    <a href={r.href} className="repo block p-5">
                      <span className="flex items-center gap-2 font-mono text-sm font-medium">
                        HikeGrig/{r.name} <Arrow />
                      </span>
                      <span className="mt-1 block text-sm text-muted">{r.text}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <a className="link mt-5 inline-flex items-center gap-1 text-sm" href={GITHUB}>
                github.com/HikeGrig <Arrow />
              </a>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="border-t border-line py-16 md:py-24" aria-labelledby="contact">
          <div className="wrap"><div className="max-w-3xl">
            <h2 id="contact" className="text-3xl md:text-5xl font-semibold tracking-tight text-balance scroll-mt-24">{t.contactTitle}</h2>
            <p className="mt-4 text-lg text-muted text-pretty">{t.contactText}</p>
            <p className="mt-8">
              <a className="font-mono text-lg md:text-2xl underline decoration-line underline-offset-8 hover:decoration-accent transition-colors duration-200 break-all" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
            </p>
            <dl className="mt-8 grid gap-3 text-sm sm:grid-cols-3">
              <div><dt className="text-muted">{t.phone}</dt><dd><a className="link" href={PHONE_HREF}>{PHONE}</a></dd></div>
              <div><dt className="text-muted">LinkedIn</dt><dd><a className="link" href={LINKEDIN} rel="me noopener">hayk-grigoryan</a></dd></div>
              <div><dt className="text-muted">GitHub</dt><dd><a className="link" href={GITHUB} rel="me noopener">HikeGrig</a></dd></div>
            </dl>
            <a className="btn btn-ghost mt-10" href="/Hayk-Grigoryan-CV.pdf" download>{t.ctaCv}</a>
          </div></div>
        </section>
      </main>

      <footer className="border-t border-line py-8">
        <div className="wrap flex flex-wrap justify-between gap-2 text-sm text-muted">
          <p>© 2026 {locale === "en" ? "Hayk Grigoryan" : "Айк Григорян"}</p>
          <p>{t.footer}</p>
        </div>
      </footer>
    </>
  );
}
