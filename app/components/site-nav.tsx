"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const workPages = [
  { href: "/paintings", label: "paintings!" },
  { href: "/drawings", label: "drawings!" },
  { href: "/mixed-media", label: "mixed media" },
  { href: "/works-in-progress", label: "works in progress" },
  { href: "/sketchbook", label: "sketchbook" },
];

export default function SiteNav({ fontClass }: { fontClass: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isHome = pathname === "/";
  const inWork = workPages.some((p) => pathname === p.href);

  const itemClass = (active: boolean) =>
    `border-b-2 pb-1 transition-opacity hover:opacity-80 ${
      active ? "border-[var(--magenta)]" : "border-transparent"
    }`;

  return (
    <header
      className={`${fontClass} sticky top-0 z-50 w-full text-black`}
      style={{ background: "var(--nav)" }}
    >
      <nav className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <Link href="/" className="text-[15pt] font-bold uppercase tracking-wide">
          Natalie Puha
        </Link>

        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-base sm:gap-x-6">
          <li>
            <Link href="/" className={`block ${itemClass(isHome)}`}>
              home
            </Link>
          </li>

          <li
            className="relative"
            // Hover is for a mouse only. On touchscreens, tapping toggles the menu.
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setOpen(true);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") setOpen(false);
            }}
          >
            <button
              type="button"
              aria-expanded={open}
              onClick={(e) => {
                const pointer = (e.nativeEvent as PointerEvent).pointerType;
                setOpen((o) => pointer === "mouse" || !o);
              }}
              className={`flex cursor-pointer items-center gap-1 ${itemClass(inWork)}`}
            >
              my work
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M7 10l5 5 5-5z" />
              </svg>
            </button>

            {open && (
              <ul
                className="absolute left-0 top-full min-w-40 py-2 shadow-lg"
                style={{ background: "var(--nav)" }}
              >
                {workPages.map((p) => (
                  <li key={p.href}>
                    <Link
                      href={p.href}
                      onClick={() => setOpen(false)}
                      className={`block px-4 py-2 hover:bg-white/10 ${
                        pathname === p.href ? "bg-white/20" : ""
                      }`}
                    >
                      {p.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>

          <li>
            <Link href="/about-me" className={`block ${itemClass(pathname === "/about-me")}`}>
              about me
            </Link>
          </li>

          <li>
            <Link
              href="/experience"
              className={`block ${itemClass(pathname === "/experience")}`}
            >
              experience
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
