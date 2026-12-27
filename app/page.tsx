import Image from "next/image";
import Link from "next/link";
import { Archivo_Narrow } from "next/font/google";
import Banner from "./components/banner";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const links = [
  { href: "/work", label: "my work" },
  { href: "/about-me", label: "about me" },
  { href: "/experience", label: "experience" },
];

export default function Home() {
  return (
    <main className={`${archivoNarrow.className} flex flex-1 flex-col`}>
      <Banner />
      <div className="mx-auto grid w-full max-w-4xl items-center gap-10 px-6 py-12 sm:grid-cols-2 sm:py-16">
        <Link
          href="/paintings"
          className="mx-auto block w-full max-w-72 transition-opacity hover:opacity-90"
        >
          <Image
            src="/paint.jpeg"
            alt="Painting of a person in glasses and a dark hoodie holding a patterned bag, with red paint tubes at their feet, against red and blue"
            width={770}
            height={1552}
            sizes="288px"
            className="h-auto w-full"
            priority
          />
        </Link>
        <div>
          <ul className="flex flex-col items-start gap-4">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="px-1 text-[18pt] font-bold underline transition-opacity hover:opacity-80"
                  style={{ background: "var(--accent)", color: "var(--magenta)" }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
