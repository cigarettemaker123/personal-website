import type { Metadata } from "next";
import Banner from "../components/banner";
import Gallery from "../components/gallery";
import {
  bagDetail,
  bluePortrait,
  orangeSelfPortrait,
  pizza,
  redAndBlue,
  seatedFigure,
  stillLife,
  threeFigures,
  vultures,
} from "../artworks";

const artworks = [
  vultures,
  seatedFigure,
  threeFigures,
  orangeSelfPortrait,
  redAndBlue,
  bagDetail,
  bluePortrait,
  stillLife,
  pizza,
];

export const metadata: Metadata = { title: "Paintings | Natalie Puha" };

export default function Paintings() {
  return (
    <main className="flex w-full flex-1 flex-col">
      <Banner title="paintings!" />
      <Gallery artworks={artworks} />
    </main>
  );
}
