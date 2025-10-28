"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { useCart } from "@/components/CartContext";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";

const menus = [
  {
    name: "Pempek Kapal Selam",
    price: 20000,
    desc: "Telur ayam utuh dibalut adonan ikan tenggiri gurih.",
    img: "/images/kapal-selam.jpg",
  },
  {
    name: "Pempek Lenjer",
    price: 20000,
    desc: "Kenyal dan penuh rasa, klasik dan otentik.",
    img: "/images/lenjer.jpg",
  },
  {
    name: "Pempek Adaan",
    price: 20000,
    desc: "Lembut di dalam, renyah di luar.",
    img: "/images/adaan.jpg",
  },
];

export default function MenuPage() {
  const supabase = createClient();
  const { addToCart } = useCart();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
      setLoading(false);
    };
    getUser();
  }, [supabase]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Memuat...
      </div>
    );
  }

  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="max-w-7xl mx-auto py-20 px-6 space-y-16">
        {menus.map((item, i) => (
          <div
            key={i}
            className={`flex flex-col md:flex-row items-center gap-8 md:gap-14 ${
              i % 2 !== 0 ? "md:flex-row-reverse" : ""
            }`}
          >
            {/* Gambar */}
            <div className="w-full md:w-1/2">
              <Image
                src={item.img}
                alt={item.name}
                width={600}
                height={400}
                className="rounded-xl object-cover w-full h-[250px] md:h-[320px]"
              />
            </div>

            {/* Deskripsi */}
            <div className="w-full md:w-1/2">
              <h2 className="text-2xl font-semibold mb-3">{item.name}</h2>
              <p className="text-gray-600 mb-4">{item.desc}</p>
              <p className="font-semibold text-black mb-5">
                Rp{item.price.toLocaleString("id-ID")}/Porsi
              </p>

              {user ? (
                <Button
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => {
                    addToCart({
                      name: item.name,
                      price: item.price,
                      img: item.img,
                      quantity: 1,
                    });
                    toast.success(`${item.name} ditambahkan ke keranjang!`);
                  }}
                >
                  Tambah ke Keranjang
                </Button>
              ) : (
                <Button
                  className="bg-gray-500 text-white hover:bg-gray-600"
                  onClick={() => (window.location.href = "/login")}
                >
                  Login untuk memesan
                </Button>
              )}
            </div>
          </div>
        ))}
      </section>

      <Footer />
    </main>
  );
}
