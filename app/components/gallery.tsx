import type { Artwork } from "../artworks";
import ArtworkImage from "./artwork-image";

// Shows artworks in the order given, so the first ones are always at the top.
// Phones get one column. Wider screens get two, and each artwork goes into
// whichever column is shorter so far.
export default function Gallery({ artworks }: { artworks: Artwork[] }) {
  const columns: { artwork: Artwork; order: number }[][] = [[], []];
  const heights = [0, 0];
  artworks.forEach((artwork, order) => {
    const shorter = heights[1] < heights[0] ? 1 : 0;
    columns[shorter].push({ artwork, order });
    heights[shorter] += artwork.height / artwork.width;
  });

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 pt-10 pb-18 sm:flex-row sm:items-start sm:pt-16 sm:pb-24">
      {columns.map((column, i) => (
        <div
          key={i}
          className="contents sm:flex sm:min-w-0 sm:flex-1 sm:flex-col sm:gap-8"
        >
          {column.map(({ artwork, order }) => (
            <div key={artwork.src} style={{ order }}>
              <ArtworkImage
                artwork={artwork}
                sizes="(max-width: 639px) 100vw, (max-width: 1024px) 50vw, 496px"
                preload={order === 0}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
