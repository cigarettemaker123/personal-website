"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Artwork } from "../artworks";

// An artwork that opens full screen when clicked.
// Close it with the X, the Escape key, or another click.
export default function ArtworkImage({
  artwork,
  sizes,
  preload = false,
}: {
  artwork: Artwork;
  sizes: string;
  preload?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  // Stop the page behind from scrolling while an artwork is open.
  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  function show() {
    setOpen(true);
    dialog.current?.showModal();
  }

  function onClose() {
    // Ignore a late close event if the artwork was already reopened.
    if (!dialog.current?.open) setOpen(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        className="block w-full cursor-zoom-in"
      >
        <Image
          src={artwork.src}
          alt={artwork.alt}
          width={artwork.width}
          height={artwork.height}
          sizes={sizes}
          className="h-auto w-full"
          preload={preload}
        />
      </button>
      <dialog
        ref={dialog}
        onClose={onClose}
        onClick={() => dialog.current?.close()}
        aria-label="Artwork, full screen"
        className="fixed inset-0 h-dvh max-h-none w-screen max-w-none cursor-zoom-out bg-black"
      >
        {open && (
          <Image
            src={artwork.src}
            alt={artwork.alt}
            fill
            sizes="100vw"
            loading="eager"
            className="object-contain"
          />
        )}
        <button
          type="button"
          aria-label="Close"
          className="absolute right-3 top-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-black/70 text-white hover:bg-black"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </dialog>
    </>
  );
}
