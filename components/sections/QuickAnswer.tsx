import { useId } from "react";

import type { QuickAnswerEntry } from "@/content/quick-answers";

export function QuickAnswer({ entry, locale = "en" }: { entry: QuickAnswerEntry; locale?: "en" | "hi" | "te" }) {
  const headingId = useId();

  return (
    <section
      data-quick-answer=""
      aria-labelledby={headingId}
      className="mb-10 border border-hair border-t-2 border-t-accent bg-surface p-6 sm:p-8"
    >
      <span className="mb-3 block font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
        {locale === "hi" ? "संक्षिप्त उत्तर" : locale === "te" ? "సంక్షిప్త సమాధానం" : "Quick answer"}
      </span>
      <h2
        id={headingId}
        className="m-0 mb-4 font-display text-[24px] font-light leading-[1.2] tracking-[-0.02em] text-fg sm:text-[28px]"
      >
        {entry.question}
      </h2>
      <p className="m-0 mb-6 text-[16px] leading-[1.65] tracking-normal text-fg">
        {entry.answer}
      </p>

      <dl className="m-0 grid grid-cols-1 gap-x-6 gap-y-3 border-t border-hair pt-5 sm:grid-cols-[minmax(140px,auto)_1fr]">
        {entry.facts.map((fact) => (
          <div key={fact.label} className="grid gap-1 sm:contents">
            <dt className="pt-0.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              {fact.label}
            </dt>
            <dd className="m-0 text-[15px] leading-[1.55] tracking-normal text-fg">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>

      {entry.sources.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-hair pt-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            {locale === "hi" ? "आधिकारिक स्रोत" : locale === "te" ? "అధికారిక వనరులు" : "Official sources"}
          </span>
          <ul className="m-0 flex list-none flex-wrap items-center gap-x-5 gap-y-1 p-0">
            {entry.sources.map((source) => (
              <li key={source.url}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center text-[14px] tracking-normal text-accent underline underline-offset-4 transition-colors hover:text-fg"
                >
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
