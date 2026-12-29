import Link from "next/link";
import { Archivo_Narrow } from "next/font/google";
import * as art from "./artworks";
import ArtworkImage from "./components/artwork-image";
import Banner from "./components/banner";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const workPages = [
  { href: "/paintings", label: "paintings!" },
  { href: "/drawings", label: "drawings!" },
  { href: "/mixed-media", label: "mixed media" },
  { href: "/works-in-progress", label: "works in progress" },
  { href: "/sketchbook", label: "sketchbook" },
];

// Positions are in pixels on a canvas this size, and scale with the screen.
// Later pieces sit on top of earlier ones.
const CANVAS_WIDTH = 1190;
const CANVAS_HEIGHT = 6860;

const collage: {
  art: art.Artwork;
  x: number;
  y: number;
  width: number;
}[] = [
  { art: art.vultures, x: 60, y: 111, width: 680 },
  { art: art.graphiteSelfPortrait, x: 700, y: 240, width: 458 },
  { art: art.seatedFigure, x: 80, y: 720, width: 500 },
  { art: art.threeFigures, x: 490, y: 1010, width: 674 },
  { art: art.orangeSelfPortrait, x: 90, y: 1440, width: 422 },
  { art: art.redAndBlue, x: 625, y: 1830, width: 529 },
  { art: art.bluePortrait, x: 50, y: 2050, width: 626 },
  { art: art.graphiteResting, x: 60, y: 2590, width: 600 },
  { art: art.couchDrawing, x: 610, y: 2960, width: 500 },
  { art: art.seatedNude, x: 90, y: 3080, width: 480 },
  { art: art.stillLife, x: 520, y: 3720, width: 645 },
  { art: art.penFace, x: 70, y: 3800, width: 436 },
  { art: art.postalSkull, x: 640, y: 4290, width: 442 },
  { art: art.eyesWithLegs, x: 100, y: 4440, width: 503 },
  { art: art.stickerPortrait, x: 640, y: 4930, width: 473 },
  { art: art.pizza, x: 60, y: 5170, width: 520 },
  { art: art.neuroticism, x: 530, y: 5600, width: 610 },
  { art: art.crepeMyrtleGarden, x: 90, y: 5960, width: 490 },
  { art: art.yellowTrees, x: 640, y: 6110, width: 480 },
];

const percent = (n: number, total: number) => `${(n / total) * 100}%`;

export default function Home() {
  return (
    <main className={`${archivoNarrow.className} flex flex-1 flex-col`}>
      <Banner />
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
          <div
            key={c.art.src}
            className="absolute"
            style={{
              left: percent(c.x, CANVAS_WIDTH),
              top: percent(c.y, CANVAS_HEIGHT),
              width: percent(c.width, CANVAS_WIDTH),
            }}
          >
            <ArtworkImage
              artwork={c.art}
              sizes={`(max-width: 1190px) ${Math.ceil((c.width / CANVAS_WIDTH) * 100)}vw, ${c.width}px`}
              preload={i === 0}
            />
          </div>
        ))}
      </div>
    </main>
  );
}
