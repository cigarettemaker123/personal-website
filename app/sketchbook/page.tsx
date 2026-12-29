import type { Metadata } from "next";
import ArtworkImage from "../components/artwork-image";
import Banner from "../components/banner";
import Carousel from "../components/carousel";
import { sketchbookPages } from "./pages";

export const metadata: Metadata = { title: "Sketchbook | Natalie Puha" };

export default function Sketchbook() {
  return (
    <main className="flex w-full flex-1 flex-col">
      <Banner title="sketchbook" />
      <div className="pt-10 sm:pt-16">
        <Carousel artworks={sketchbookPages} label="Sketchbook pages" />
      </div>
      <div className="mx-auto grid w-full max-w-6xl grid-cols-2 items-start gap-3 px-6 py-10 sm:grid-cols-3 sm:gap-5 sm:py-16 lg:grid-cols-4">
        {sketchbookPages.map((page) => (
          <div key={page.src}>
            <ArtworkImage
              artwork={page}
              sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 264px"
            />
          </div>
        ))}
      </div>
    </main>
  );
}
