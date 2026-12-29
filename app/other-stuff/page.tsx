import type { Metadata } from "next";
import Banner from "../components/banner";
import Gallery from "../components/gallery";
import {
  crepeMyrtleGarden,
  eyesWithLegs,
  neuroticism,
  penFace,
  postalSkull,
  seatedNude,
  stickerPortrait,
  yellowTrees,
} from "../artworks";

const artworks = [
  seatedNude,
  penFace,
  postalSkull,
  eyesWithLegs,
  stickerPortrait,
  neuroticism,
  crepeMyrtleGarden,
  yellowTrees,
];

export const metadata: Metadata = { title: "Other stuff | Natalie Puha" };

export default function OtherStuff() {
  return (
    <main className="flex w-full flex-1 flex-col">
      <Banner title="other stuff" />
      <Gallery artworks={artworks} />
    </main>
  );
}
