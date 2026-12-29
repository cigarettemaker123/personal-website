import type { Metadata } from "next";
import Image from "next/image";
import { Archivo_Narrow } from "next/font/google";
import Banner from "../components/banner";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = { title: "About me | Natalie Puha" };

export default function AboutMe() {
  return (
    <main className={`${archivoNarrow.className} flex flex-1 flex-col`}>
      <Banner title="about me" />
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-12 px-6 py-12 text-xl leading-relaxed sm:py-16">
        <figure className="flex flex-col gap-2">
          <Image
            src="/natalie-in-gallery.jpg"
            alt="Natalie Puha smiling in a gallery with a blue wall, beside drawings and watercolor paintings by James Kirk laid out on the floor"
            width={2208}
            height={1656}
            sizes="(max-width: 672px) 100vw, 624px"
            className="h-auto w-full"
            preload
          />
          <figcaption className="text-base">
            Installing drawings and watercolor paintings by James Kirk, Cannon
            Gallery of Art, 2024
          </figcaption>
        </figure>
        <section className="flex flex-col gap-5">
          <h2 className="border-b-2 border-[var(--magenta)] pb-1 text-3xl font-bold">
            artist statement
          </h2>
          <p>
            I don’t take myself too seriously; I’ve found that taking myself too
            seriously severely impedes my ability to create. I most identify
            with the Art for art’s sake philosophy. My pieces, often figurative
            paintings, aren’t usually created with the intention of conveying a
            specific narrative… At least not one I can articulate. Meaning is
            often secondary or exposed to me through or after the process. A
            certain appreciation is reflected through my process, which involves
            sitting and carefully studying my subject matter for hours at a
            time. Exposure to many different media, perspectives, and art
            history classes has prompted me to consider what I add to the
            conversation.
          </p>
        </section>
      </div>
    </main>
  );
}
