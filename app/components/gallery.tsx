import Image from "next/image";
import type { Artwork } from "../artworks";

export default function Gallery({ artworks }: { artworks: Artwork[] }) {
  return (
    <div className="mx-auto w-full max-w-5xl columns-1 gap-8 px-6 py-10 sm:columns-2 sm:py-16">
      {artworks.map((a, i) => (
        <Image
          key={a.src}
          src={a.src}
          alt={a.alt}
          width={a.width}
          height={a.height}
          sizes="(max-width: 639px) 100vw, (max-width: 1024px) 50vw, 496px"
          className="mb-8 h-auto w-full break-inside-avoid"
          preload={i === 0}
        />
      ))}
    </div>
  );
}
