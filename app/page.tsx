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
      <ul className="flex flex-col items-center gap-4 px-6 py-12">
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
    </main>
  );
}
