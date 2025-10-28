// app/tentang/TentangPageClient.tsx
"use client";

import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function TentangPageClient() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative w-full h-[50vh] md:h-[70vh] overflow-hidden">
        <Image
          src="/images/pempek-hero.jpg"
          alt="Tentang Pempek.Yuuuk"
          fill
          className="object-cover brightness-50"
          priority
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Tentang Kami</h1>
          <p className="max-w-2xl text-sm md:text-base text-gray-200 leading-relaxed">
            Cerita kelezatan yang lahir dari tradisi, cinta, dan dedikasi untuk
            menjaga cita rasa khas Palembang yang otentik.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-6xl mx-auto py-20 px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Gambar */}
        <div className="relative w-full h-[320px] md:h-[400px] rounded-xl overflow-hidden shadow-md">
          <Image
            src="/images/pempek.yuuuk-dapur.png"
            alt="Tim Pempek.Yuuuk"
            fill
            className="object-cover"
          />
        </div>

        {/* Teks */}
        <div>
          <h2 className="text-3xl font-semibold mb-4 text-gray-800">
            Dari Dapur Keluarga ke Meja Anda 🍽️
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Pempek.Yuuuk berawal dari resep turun-temurun keluarga di Palembang
            yang telah diwariskan selama lebih dari tiga generasi. Kami percaya
            bahwa makanan terbaik adalah yang dibuat dengan cinta dan bahan
            alami berkualitas.
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            Setiap potongan pempek kami diolah dari ikan tenggiri segar, tepung
            terbaik, dan diracik dengan takaran sempurna untuk menghasilkan rasa
            gurih, kenyal, dan otentik khas Palembang.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Misi kami sederhana — menghadirkan kebahagiaan dalam setiap gigitan.
            Kami bangga menjadi bagian dari perjalanan rasa Anda dan berharap
            setiap pempek dari kami membawa kehangatan khas keluarga
            Pempek.Yuuuk.
          </p>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
