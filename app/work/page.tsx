import Image from "next/image";
import Link from "next/link";
import { Archivo_Narrow } from "next/font/google";
import * as art from "../artworks";
import Banner from "../components/banner";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const workPages = [
  { href: "/paintings", label: "paintings!" },
  { href: "/drawings", label: "drawings!" },
  { href: "/other-stuff", label: "other stuff" },
];

// Positions are in pixels on a canvas this size, and scale with the screen.
// Later pieces sit on top of earlier ones.
const CANVAS_WIDTH = 1190;
const CANVAS_HEIGHT = 8570;

const paintings = "/paintings";
const drawings = "/drawings";
const other = "/other-stuff";

const collage: {
  art: art.Artwork;
  page: string;
  x: number;
  y: number;
  width: number;
}[] = [
  // website_layout
  { art: art.penFace, page: other, x: 129, y: 111, width: 436 },
  { art: art.threeFigures, page: paintings, x: 86, y: 743, width: 674 },
  { art: art.graphiteSelfPortrait, page: drawings, x: 624, y: 311, width: 458 },
  { art: art.orangeSelfPortrait, page: paintings, x: 626, y: 1207, width: 422 },
  { art: art.stillLife, page: paintings, x: 60, y: 1587, width: 645 },
  { art: art.bluePortrait, page: paintings, x: 478, y: 1991, width: 626 },

  // website_layout_2
  { art: art.eyesWithLegs, page: other, x: 67, y: 2526, width: 503 },
  { art: art.fourSkulls, page: other, x: 492, y: 2599, width: 636 },
  { art: art.vultures, page: paintings, x: 182, y: 4304, width: 779 },
  { art: art.redAndBlue, page: paintings, x: 635, y: 3285, width: 529 },
  { art: art.stickerPortrait, page: other, x: 318, y: 2944, width: 473 },
  { art: art.postalSkull, page: other, x: 152, y: 3599, width: 442 },

  // pieces that were not in the mock-ups
  { art: art.crepeMyrtle, page: other, x: 90, y: 4985, width: 480 },
  { art: art.seatedFigure, page: paintings, x: 540, y: 5060, width: 540 },
  { art: art.bunica, page: other, x: 60, y: 5660, width: 640 },
  { art: art.couchDrawing, page: drawings, x: 660, y: 5900, width: 460 },
  { art: art.pizza, page: paintings, x: 80, y: 6140, width: 520 },
  { art: art.crepeMyrtleGarden, page: other, x: 70, y: 6850, width: 490 },
  { art: art.neuroticism, page: other, x: 540, y: 6600, width: 610 },
  { art: art.seatedNude, page: other, x: 620, y: 7100, width: 480 },
  { art: art.graphiteResting, page: drawings, x: 90, y: 7540, width: 600 },
  { art: art.yellowTrees, page: other, x: 640, y: 7820, width: 480 },
];

const percent = (n: number, total: number) => `${(n / total) * 100}%`;

export default function Work() {
  return (
    <main
      className={`${archivoNarrow.className} flex flex-1 flex-col`}
      style={{ background: "var(--indigo)" }}
    >
      <Banner title="my work" />
      <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 px-6 pt-10">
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
      <div
        className="relative mx-auto w-full max-w-[1190px]"
        style={{ aspectRatio: `${CANVAS_WIDTH} / ${CANVAS_HEIGHT}` }}
      >
        {collage.map((c, i) => (
          <Link
            key={c.art.src}
            href={c.page}
            className="absolute block"
            style={{
              left: percent(c.x, CANVAS_WIDTH),
              top: percent(c.y, CANVAS_HEIGHT),
              width: percent(c.width, CANVAS_WIDTH),
            }}
          >
            <Image
              src={c.art.src}
              alt={c.art.alt}
              width={c.art.width}
              height={c.art.height}
              sizes={`(max-width: 1190px) ${Math.ceil((c.width / CANVAS_WIDTH) * 100)}vw, ${c.width}px`}
              className="h-auto w-full"
              preload={i === 0}
            />
          </Link>
        ))}
      </div>
    </main>
  );
}
