// app/tentang/page.tsx
import type { Metadata } from "next";
import TentangPageClient from "./TentangPageClient";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Kenali lebih dekat Pempek.Yuuuk — pelopor pempek autentik Palembang yang dibuat dengan resep turun-temurun dan bahan pilihan terbaik.",
  openGraph: {
    title: "Tentang Pempek.Yuuuk",
    description:
      "Cerita di balik Pempek.Yuuuk, usaha keluarga yang berkomitmen menghadirkan cita rasa Palembang yang tak lekang oleh waktu.",
    url: "/tentang",
    images: [
      {
        url: "/images/about-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Tentang Pempek.Yuuuk",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tentang Pempek.Yuuuk",
    description:
      "Cerita di balik Pempek.Yuuuk dan semangat kami menjaga keaslian rasa pempek Palembang.",
    images: ["/images/about-hero.jpg"],
  },
};

export default function TentangPage() {
  return <TentangPageClient />;
}
