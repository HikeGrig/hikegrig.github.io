"use client";

import { useId, useState } from "react";

export default function CodeTabs({ files, label, note }: { files: { name: string; html: string }[]; label: string; note: string }) {
  const [i, setI] = useState(0);
  const id = useId();
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const n = (i + (e.key === "ArrowRight" ? 1 : files.length - 1)) % files.length;
    setI(n);
    document.getElementById(`${id}-t${n}`)?.focus();
  };
  return (
    <div data-ui className="code overflow-hidden">
      <div role="tablist" aria-label={label} className="flex overflow-x-auto bg-black/25" onKeyDown={onKey}>
        {files.map((f, n) => (
          <button
            key={f.name}
            id={`${id}-t${n}`}
            role="tab"
            type="button"
            aria-selected={n === i}
            aria-controls={`${id}-p`}
            tabIndex={n === i ? 0 : -1}
            onClick={() => setI(n)}
            className="tab"
          >
            <code>{f.name}</code>
          </button>
        ))}
      </div>
      <div id={`${id}-p`} role="tabpanel" aria-labelledby={`${id}-t${i}`} tabIndex={0} className="max-h-[440px] overflow-auto text-[13px] leading-relaxed" dangerouslySetInnerHTML={{ __html: files[i].html }} />
      <p className="bg-black/25 px-4 py-2.5 text-[13px] text-[#c9bcb5]">{note}</p>
    </div>
  );
}
