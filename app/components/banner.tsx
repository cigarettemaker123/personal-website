import Link from "next/link";
import { Archivo_Narrow } from "next/font/google";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export default function Banner({ title }: { title?: string }) {
  return (
    <section
      className={`${archivoNarrow.className} flex items-center justify-center px-6 py-10 sm:py-14`}
      style={{ background: "var(--blue)" }}
    >
      <h1
        className="text-center text-6xl font-bold uppercase tracking-tight sm:text-8xl"
        style={{
          color: "var(--teal)",
          textShadow: "4px 4px 0 var(--pink), -3px -3px 0 var(--orange)",
        }}
      >
        {title ?? (
          <Link href="/" className="transition-opacity hover:opacity-90">
            Natalie Puha
          </Link>
        )}
      </h1>
    </section>
  );
}
