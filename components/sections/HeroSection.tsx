import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Hero() {
  return (
    <section id="beranda" className="py-20 bg-white">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Bagian Teks */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
            Pempek.Yuuuk: Citarasa Asli Palembang
          </h1>
          <p className="text-gray-600 text-lg mb-8 max-w-xl mx-auto md:mx-0">
            Rasakan kelezatan pempek legendaris dengan resep turun-temurun,
            dibuat dengan cinta dan bahan pilihan terbaik. Setiap gigitan adalah
            perjalanan rasa yang tak terlupakan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link
              href="https://wa.me/6289682249406"
              className="bg-orange-600 hover:bg-orange-700 text-white text-lg px-6 py-3 rounded-lg"
            >
              Pesan Sekarang!
            </Link>
            <Link
              href="/menu"
              className="bg-black hover:bg-gray-800 text-white text-lg px-6 py-3 rounded-lg"
            >
              Lihat Menu
            </Link>
          </div>
        </div>

        {/* Bagian Gambar — hanya muncul di layar md ke atas */}
        <div className="hidden md:flex flex-1 justify-center md:justify-end">
          <div className="rounded-lg overflow-hidden shadow-md max-w-md">
            <Image
              src="/images/pempek-hero.jpg"
              alt="Pempek Palembang"
              width={500}
              height={500}
              className="object-cover w-full h-auto"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
