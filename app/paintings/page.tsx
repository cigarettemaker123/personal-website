import Image from "next/image";
import Banner from "../components/banner";

export default function Paintings() {
  return (
    <main className="flex w-full flex-1 flex-col">
      <Banner title="paintings!" />
      <div className="relative mx-auto my-10 sm:my-16 aspect-[4/3] w-full max-w-4xl overflow-hidden">
        <Image
          src="/paint.jpeg"
          alt="A painting by Natalie Puha"
          fill
          sizes="(max-width: 896px) 100vw, 896px"
          className="object-contain"
          priority
        />
      </div>
    </main>
  );
}
