import type { Metadata } from "next";
import Banner from "../components/banner";
import Gallery from "../components/gallery";
import {
  bunica,
  crepeMyrtle,
  crepeMyrtleGarden,
  eyesWithLegs,
  fourSkulls,
  neuroticism,
  penFace,
  postalSkull,
  seatedNude,
  stickerPortrait,
  yellowTrees,
} from "../artworks";

const artworks = [
  bunica,
  crepeMyrtle,
  penFace,
  eyesWithLegs,
  fourSkulls,
  stickerPortrait,
  postalSkull,
  neuroticism,
  crepeMyrtleGarden,
  seatedNude,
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
