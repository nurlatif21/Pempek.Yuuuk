import { FaWhatsapp, FaInstagram, FaYoutube } from "react-icons/fa";
import Link from "next/link";

export default function AboutSection() {
  return (
    <section id="tentang-kami" className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        {/* Konten */}
        <div className="grid md:grid-cols-4 gap-8 text-center md:text-left">
          {/* Logo / Brand */}
          <div className="col-span-1 flex flex-col items-center md:items-start">
            <h3 className="text-xl font-semibold mb-2">Pempek.Yuuuk</h3>
            <p className="text-gray-600 text-sm max-w-xs">
              Rasakan kelezatan pempek legendaris dengan resep turun-temurun,
              dibuat dengan cinta dan bahan pilihan terbaik. Setiap gigitan
              adalah perjalanan rasa yang tak terlupakan.
            </p>
          </div>

          {/* Sosial Media */}
          <div>
            <h4 className="font-semibold mb-3">Sosial Media</h4>
            <ul className="space-y-2 text-gray-600">
              <li>
                <Link
                  href="https://wa.me/6289682249406"
                  className="hover:text-black"
                >
                  Whatsapp
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-black">
                  YouTube
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.instagram.com/pempek.yuuuk/"
                  className="hover:text-black"
                >
                  Instagram
                </Link>
              </li>
            </ul>
          </div>

          {/* Navigasi Cepat */}
          <div>
            <h4 className="font-semibold mb-3">Navigasi Cepat</h4>
            <ul className="space-y-2 text-gray-600">
              <li>
                <Link href="/" className="hover:text-black">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-black">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/tentang-kami" className="hover:text-black">
                  Tentang Kami
                </Link>
              </li>
            </ul>
          </div>

          {/* Informasi Tambahan */}
          <div>
            <h4 className="font-semibold mb-3">Informasi</h4>
            <ul className="space-y-2 text-gray-600">
              <li>
                <Link href="#cara-pemesanan" className="hover:text-black">
                  Cara Pemesanan
                </Link>
              </li>
              <li>
                <Link href="#faq" className="hover:text-black">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="#kebijakan" className="hover:text-black">
                  Kebijakan Privasi
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Garis bawah + Sosmed Icon */}
        <div className="mt-12 border-t pt-6 flex flex-col md:flex-row items-center justify-between text-gray-500 text-sm">
          <p>
            © {new Date().getFullYear()} Pempek.Yuuuk. Semua Hak Dilindungi.
          </p>

          <div className="flex space-x-4 mt-3 md:mt-0">
            <Link href="https://wa.me/6289682249406" aria-label="Whatsapp">
              <FaWhatsapp size={20} className="hover:text-black" />
            </Link>
            <Link href="#" aria-label="YouTube">
              <FaYoutube size={20} className="hover:text-black" />
            </Link>
            <Link
              href="https://www.instagram.com/pempek.yuuuk/"
              aria-label="Instagram"
            >
              <FaInstagram size={20} className="hover:text-black" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
