import { Archivo_Narrow } from "next/font/google";
import Banner from "./components/banner";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export default function Home() {
  return (
    <main className={`${archivoNarrow.className} flex flex-1 flex-col`}>
      <Banner />
    </main>
  );
}
