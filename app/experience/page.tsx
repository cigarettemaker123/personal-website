import type { Metadata } from "next";
import { Archivo_Narrow } from "next/font/google";
import Banner from "../components/banner";
import { sections } from "./data";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = { title: "Experience | Natalie Puha" };

const textClass = { bold: "font-bold", italic: "italic" };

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
            <ul className="mt-6 flex flex-col gap-4 text-lg leading-snug">
              {s.entries.map((e, i) => (
                <li key={i} className="grid sm:grid-cols-[6rem_1fr] sm:gap-6">
                  <span>{e.when}</span>
                  <p>
                    {e.text.map((t, j) => (
                      <span key={j} className={t.style && textClass[t.style]}>
                        {t.text}
                      </span>
                    ))}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
