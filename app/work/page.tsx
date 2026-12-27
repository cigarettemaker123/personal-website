import Link from "next/link";
import { Archivo_Narrow } from "next/font/google";
import Banner from "../components/banner";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const workPages = [
  { href: "/paintings", label: "paintings!" },
  // hidden until there is work to show:
  // { href: "/drawings", label: "drawings!" },
  // { href: "/other-stuff", label: "other stuff" },
];

export default function Work() {
  return (
    <main className={`${archivoNarrow.className} flex flex-1 flex-col`}>
      <Banner title="my work" />
      <ul className="flex flex-col items-center gap-4 px-6 py-12">
        {workPages.map((p) => (
          <li key={p.href}>
            <Link
              href={p.href}
              className="px-1 text-[18pt] font-bold underline transition-opacity hover:opacity-80"
              style={{ background: "var(--accent)", color: "var(--magenta)" }}
            >
              {p.label}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
