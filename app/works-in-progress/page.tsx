import type { Metadata } from "next";
import Banner from "../components/banner";
import Gallery from "../components/gallery";
import {
  wipCouch,
  wipRedLandscape,
  wipStrawPortrait,
  wipTreeCollage,
} from "../artworks";

const artworks = [
  wipStrawPortrait,
  wipCouch,
  wipRedLandscape,
  wipTreeCollage,
];

export const metadata: Metadata = { title: "Works in progress | Natalie Puha" };

export default function WorksInProgress() {
  return (
    <main className="flex w-full flex-1 flex-col">
      <Banner title="works in progress" />
      <Gallery artworks={artworks} />
    </main>
  );
}
