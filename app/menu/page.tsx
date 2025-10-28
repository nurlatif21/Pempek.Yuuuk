// app/menu/page.tsx
import type { Metadata } from "next";
import MenuPageClient from "./MenuPageClient";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Nikmati beragam pilihan Pempek.Yuuuk — cita rasa Palembang yang autentik dengan resep turun-temurun.",
  openGraph: {
    title: "Menu Pempek.Yuuuk",
    description:
      "Jelajahi berbagai pilihan pempek lezat — kapal selam, lenjer, adaan, dan lainnya!",
    url: "/menu",
    images: [
      {
        url: "/images/pempek-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Pempek.Yuuuk Menu",
      },
    ],
  },
};

export default function MenuPage() {
  return <MenuPageClient />;
}
