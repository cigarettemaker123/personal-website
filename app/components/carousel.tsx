"use client";

import { useRef, useState } from "react";
import type { Artwork } from "../artworks";
import ArtworkImage from "./artwork-image";

// Each slide is at most this wide, so a whole page fits on the screen.
const SLIDE_WIDTH = "min(76vw, 52dvh)";

const arrowClass =
  "absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/70 text-white hover:bg-black";

// A row of artworks to move through with the arrows, a swipe, or the arrow keys.
export default function Carousel({
  artworks,
  label,
}: {
  artworks: Artwork[];
  label: string;
}) {
  const strip = useRef<HTMLDivElement>(null);
  const target = useRef(0);
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [current, setCurrent] = useState(0);

  // The slide closest to the middle of the strip.
  function nearest() {
    const el = strip.current;
    if (!el) return 0;
    const middle = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let bestDistance = Infinity;
    Array.from(el.children).forEach((child, i) => {
      const slide = child as HTMLElement;
      const distance = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - middle);
      if (distance < bestDistance) {
        best = i;
        bestDistance = distance;
      }
    });
    return best;
  }

  function onScroll() {
    setCurrent(nearest());
    // Once scrolling stops, the arrows continue from wherever it ended up.
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      target.current = nearest();
    }, 150);
  }

  function move(step: number) {
    const el = strip.current;
    if (!el) return;
    const next = (target.current + step + artworks.length) % artworks.length;
    const wraps = Math.abs(next - target.current) > 1;
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.current = next;
    const slide = el.children[next] as HTMLElement;
    el.scrollTo({
      left: slide.offsetLeft - (el.clientWidth - slide.offsetWidth) / 2,
      behavior: wraps || reduceMotion ? "instant" : "smooth",
    });
  }

  return (
    <section aria-roledescription="carousel" aria-label={label} className="w-full">
      <div className="relative">
        <div
          ref={strip}
          onScroll={onScroll}
          onKeyDown={(e) => {
            // Leave the keys alone while an artwork is open full screen.
            if ((e.target as HTMLElement).closest("dialog")) return;
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
            e.preventDefault();
            move(e.key === "ArrowLeft" ? -1 : 1);
          }}
          tabIndex={0}
          aria-label={`${label}, scrollable`}
          className="relative flex snap-x snap-mandatory items-center gap-4 overflow-x-auto [scrollbar-width:none] sm:gap-8 [&::-webkit-scrollbar]:hidden"
          style={{ paddingInline: `calc(50% - ${SLIDE_WIDTH} / 2)` }}
        >
          {artworks.map((artwork, i) => (
            <div
              key={artwork.src}
              className={`shrink-0 snap-center transition-opacity duration-300 ${
                i === current ? "" : "opacity-50"
              }`}
              style={{ width: SLIDE_WIDTH }}
            >
              <ArtworkImage
                artwork={artwork}
                sizes="(max-width: 639px) 76vw, 600px"
                preload={i === 0}
              />
            </div>
          ))}
        </div>
        <button
          type="button"
          aria-label="Previous"
          onClick={() => move(-1)}
          className={`${arrowClass} left-2 sm:left-8`}
        >
          <Arrow d="M15 5l-7 7 7 7" />
        </button>
        <button
          type="button"
          aria-label="Next"
          onClick={() => move(1)}
          className={`${arrowClass} right-2 sm:right-8`}
        >
          <Arrow d="M9 5l7 7-7 7" />
        </button>
      </div>
      <p aria-live="polite" className="pt-4 text-center">
        {current + 1} / {artworks.length}
      </p>
    </section>
  );
}

function Arrow({ d }: { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}
