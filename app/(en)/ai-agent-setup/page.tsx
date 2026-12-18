import { SITE, EMAIL, PHONE } from "@/components/content";

const title = "How I run a 24/7 AI agent team";
const description = "How I use Claude Code and Codex across one server and one laptop, from the first sales brief to QA checks and Telegram reports.";
const url = SITE + "/ai-agent-setup/";
export const metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { type: "article", title, description, url, images: [SITE + "/og.png"] },
  twitter: { card: "summary_large_image", title, description, images: [SITE + "/og.png"] },
};

const paragraphs = [
  "I run about 12 agents on one server and one laptop. The server runs cron jobs around the clock, so the agents can check for work even when my laptop is closed. I use the laptop when I need to work on the project files myself.",
  "The sales agents review leads and prepare follow-ups. On the content side, the agents take a brief and write a draft for me to review.",
  "For development work, I keep a queue of requests. Each day an agent checks which ones are ready and reads the notes from the previous run. When there's a change to test, the QA agent checks the layout on phones and desktops. It records what passed and where it ran into trouble.",
  "On December 18, two failed checks were still on the list. Both links led to demos we'd deliberately let expire. The development agent checked the latest QA notes and left those sites alone. There were no new requests ready to build that day, so I didn't have to go through the old tickets myself.",
  "Each task has a text file that travels between the server and the laptop. I put the instructions in it, including where the result should go. If a decision needs my approval, that goes in the file too. The next agent picks up the assignment from an inbox and adds a short note to the file when it finishes. I get a Telegram report with enough detail to go straight to the draft or the failed check.",
  "I use Claude Code and Codex. A router checks how much of each service I've used and automatically assigns the work. I used to check both usage screens myself before handing off a task. The limits still apply, so a job may have to wait if both services are at capacity.",
  "I haven't tracked enough comparable jobs to say how many hours this saves me each week. What I notice most is how little copying I do now. I can pick up a task on my laptop without pasting the history into a new chat, and the Telegram report saves me from writing a status update from the QA notes.",
  "For a small agency, I'd start with a handoff that happens every week. Before scheduling it, I'd try a real example where the agent should leave everything alone, like those expired demos."
];

export default function CaseStudy() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
      <a className="tl font-medium" href="/#agents">← Hayk Grigoryan</a>
      <article>
        <h1 className="t-head my-12">{title}</h1>
        <div className="max-w-[65ch] space-y-6 text-lg leading-relaxed text-pretty">
          {paragraphs.map(text => <p key={text.slice(0, 24)}>{text}</p>)}
        </div>
      </article>
      <footer className="mt-12 border-t pt-8">
        <h2 className="t-lead font-medium">Want to set this up for your team?</h2>
        <div className="mt-6 flex flex-wrap items-center gap-6">
          <a className="btn" href={`mailto:${EMAIL}`}>Email me</a>
          <a className="tl py-3" href={`https://t.me/${PHONE.replaceAll(" ", "")}`}>Message me on Telegram</a>
        </div>
      </footer>
    </main>
  );
}
