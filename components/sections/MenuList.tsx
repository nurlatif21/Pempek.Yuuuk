"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/CartContext";

const menus = [
  {
    name: "Pempek Kapal Selam",
    price: 20000,
    img: "/images/kapal-selam.jpg",
  },
  {
    name: "Pempek Lenjer",
    price: 20000,
    img: "/images/lenjer.jpg",
  },
  {
    name: "Pempek Adaan",
    price: 20000,
    img: "/images/adaan.jpg",
  },
];

export default function MenuList() {
  const { addToCart } = useCart();

  return (
    <section id="menu" className="container mx-auto py-16 px-4">
      <h2 className="text-2xl font-bold mb-8 text-center">Daftar Menu</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {menus.map((item, i) => (
          <div
            key={i}
            className="flex flex-col border rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow bg-white"
          >
            <Image
              src={item.img}
              alt={item.name}
              width={400}
              height={400}
              className="w-full h-80 object-cover"
            />

            <div className="p-4 text-center flex flex-col flex-grow">
              <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
              <p className="text-gray-600 mb-4">
                Rp{item.price.toLocaleString("id-ID")}/Porsi
              </p>

              <div className="mt-auto">
                <Button
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() =>
                    addToCart({
                      name: item.name,
                      price: item.price,
                      img: item.img,
                      quantity: 1,
                    })
                  }
                >
                  Tambah ke Keranjang
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
