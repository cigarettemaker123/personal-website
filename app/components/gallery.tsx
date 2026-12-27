import type { Artwork } from "../artworks";
import ArtworkImage from "./artwork-image";

export default function Gallery({ artworks }: { artworks: Artwork[] }) {
  return (
    <div className="mx-auto w-full max-w-5xl columns-1 gap-8 px-6 py-10 sm:columns-2 sm:py-16">
      {artworks.map((a, i) => (
        <div key={a.src} className="mb-8 break-inside-avoid">
          <ArtworkImage
            artwork={a}
            sizes="(max-width: 639px) 100vw, (max-width: 1024px) 50vw, 496px"
            preload={i === 0}
          />
        </div>
      ))}
    </div>
  );
}
