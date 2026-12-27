import type { Metadata } from "next";
import Banner from "../components/banner";
import Gallery from "../components/gallery";
import {
  couchDrawing,
  graphiteResting,
  graphiteSelfPortrait,
} from "../artworks";

const artworks = [
  graphiteSelfPortrait,
  couchDrawing,
  graphiteResting,
];

export const metadata: Metadata = { title: "Drawings | Natalie Puha" };

export default function Drawings() {
  return (
    <main className="flex w-full flex-1 flex-col">
      <Banner title="drawings!" />
      <Gallery artworks={artworks} />
    </main>
  );
}
