import { codeToHtml } from "shiki";
import CodeTabs from "./CodeTabs";

// Highlighted at build time: the page ships plain HTML, no highlighter in the browser.
async function render(code: string, lang: string) {
  return codeToHtml(code, {
    lang,
    themes: { light: "github-light-high-contrast", dark: "github-dark-dimmed" },
    defaultColor: false,
  });
}

export default async function Code({ files, label, note }: { files: { name: string; code: string; lang: string }[]; label: string; note: string }) {
  const rendered = await Promise.all(files.map(async (f) => ({ name: f.name, html: await render(f.code, f.lang) })));
  return <CodeTabs files={rendered} label={label} note={note} />;
}
