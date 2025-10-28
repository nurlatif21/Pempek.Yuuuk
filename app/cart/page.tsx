"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/components/CartContext";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function CartPage() {
  const { cart, removeFromCart, clearCart } = useCart();
  const router = useRouter();
  const supabase = createClient();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const checkUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push("/login");
      } else {
        setUser(user);
      }
    };
    checkUser();
  }, [supabase, router]);

  if (!user) return null;

  // ✅ Ambil nama lengkap dari metadata, fallback ke email
  const fullName =
    user.user_metadata?.full_name ||
    user.user_metadata?.name ||
    user.email ||
    "Pelanggan";

  // ✅ Hitung total harga
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckout = () => {
    const pesan = cart
      .map(
        (item) =>
          `🍽️ ${item.name} x${item.quantity} = Rp${(
            item.price * item.quantity
          ).toLocaleString("id-ID")}`
      )
      .join("\n");

    const text = `Halo, saya *${fullName}* ingin memesan:\n${pesan}\n\nTotal: Rp${total.toLocaleString(
      "id-ID"
    )}`;
    const encoded = encodeURIComponent(text);
    const whatsappNumber = "6289682249406";
    window.open(`https://wa.me/${whatsappNumber}?text=${encoded}`, "_blank");
  };

  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto py-20 px-6">
        <h1 className="text-3xl font-bold mb-8">Keranjang Belanja</h1>

        {cart.length === 0 ? (
          <p className="text-gray-600">Keranjang masih kosong.</p>
        ) : (
          <div className="space-y-4">
            {cart.map((item, i) => (
              <div
                key={i}
                className="flex justify-between items-center border-b py-3"
              >
                <div>
                  <h2 className="font-semibold">{item.name}</h2>
                  <p className="text-sm text-gray-500">
                    {item.quantity} x Rp{item.price.toLocaleString("id-ID")}
                  </p>
                </div>
                <Button
                  variant="destructive"
                  onClick={() => removeFromCart(item.name)}
                >
                  Hapus
                </Button>
              </div>
            ))}

            <div className="flex justify-between mt-6 text-lg font-semibold">
              <span>Total:</span>
              <span>Rp{total.toLocaleString("id-ID")}</span>
            </div>

            <div className="flex gap-3 mt-6">
              <Button
                className="bg-green-600 hover:bg-green-700"
                onClick={handleCheckout}
              >
                Checkout via WhatsApp
              </Button>
              <Button variant="outline" onClick={clearCart}>
                Kosongkan
              </Button>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
