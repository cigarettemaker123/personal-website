import type { Metadata } from "next";
import { Archivo_Narrow } from "next/font/google";
import Banner from "../components/banner";
import { sections, type Entry } from "./data";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = { title: "Experience | Natalie Puha" };

const textClass = { bold: "font-bold", italic: "italic" };

const lastYear = (when: string) => Number(when.match(/\d{4}/g)?.at(-1) ?? 0);

// Newest first, with each date shown once. Longer spans like 2024-2026 come
// before single years.
function byYear(entries: Entry[]) {
  const years = new Map<string, Entry[]>();
  for (const e of entries) {
    years.set(e.when, [...(years.get(e.when) ?? []), e]);
  }
  return [...years].sort(
    ([a], [b]) => lastYear(b) - lastYear(a) || b.length - a.length,
  );
}

export default function Experience() {
  return (
    <main className={`${archivoNarrow.className} flex flex-1 flex-col`}>
      <Banner title="experience" />
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-14 px-6 py-12 sm:py-16">
        <nav aria-label="On this page">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-lg font-bold">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="underline hover:opacity-80">
                  {s.heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {sections.map((s) => (
          <section
            key={s.id}
            id={s.id}
            className="scroll-mt-32 sm:scroll-mt-24"
          >
            <h2 className="border-b-2 border-[var(--magenta)] pb-1 text-3xl font-bold">
              {s.heading}
            </h2>
            <div className="divide-y divide-black/25">
              {byYear(s.entries).map(([when, entries]) => (
                <div
                  key={when}
                  className="grid gap-2 py-6 sm:grid-cols-[6rem_1fr] sm:gap-6"
                >
                  <p className="text-xl font-bold leading-snug">{when}</p>
                  <ul className="flex flex-col gap-4 text-lg leading-snug">
                    {entries.map((e, i) => (
                      <li key={i}>
                        {e.text.map((t, j) => (
                          <span
                            key={j}
                            className={t.style && textClass[t.style]}
                          >
                            {t.text}
                          </span>
                        ))}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
