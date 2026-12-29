import type { Metadata } from "next";
import { Archivo_Narrow, Geist, Geist_Mono } from "next/font/google";
import SiteNav from "./components/site-nav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Natalie Puha",
  description: "Paintings, drawings and mixed media by Natalie Puha",
  verification: {
    google: "fxiXsBGZWVpslKUrlz8Rk2WSTb4D5QxXgJtECp1Y5E8",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SiteNav fontClass={archivoNarrow.className} />
        {children}
        <footer
          className={`${archivoNarrow.className} px-6 py-5 text-center text-lg text-black`}
          style={{ background: "var(--nav)" }}
        >
          contact:{" "}
          <a
            href="mailto:nataliepuha29@gmail.com"
            className="font-bold underline hover:opacity-80"
          >
            nataliepuha29@gmail.com
          </a>
        </footer>
      </body>
    </html>
  );
}
