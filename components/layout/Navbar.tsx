"use client";

import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Menu, ShoppingCart } from "lucide-react";
import { useState, useEffect } from "react";
import { useCart } from "@/components/CartContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const supabase = createClient();
  const { cart } = useCart();

  useEffect(() => {
    // Get initial user
    const fetchUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
    };
    fetchUser();

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setIsOpen(false);
  };

  return (
    <nav className="w-full bg-white border-b sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between py-4 px-4">
        {/* Logo */}
        <Link href="/" className="text-lg font-semibold text-gray-900">
          Pempek.Yuuuk
        </Link>

        {/* Navigasi Tengah (Desktop) */}
        <div className="hidden md:flex space-x-10 text-gray-700 font-medium">
          <Link href="/" className="hover:text-black transition-colors">
            Beranda
          </Link>
          <Link href="/menu" className="hover:text-black transition-colors">
            Menu
          </Link>
          <Link
            href="/tentang-kami"
            className="hover:text-black transition-colors"
          >
            Tentang Kami
          </Link>
        </div>

        {/* Tombol Kanan (Desktop) */}
        <div className="hidden md:flex items-center gap-3">
          {user && (
            <Link href="/cart" className="relative">
              <ShoppingCart className="h-6 w-6 text-gray-700 hover:text-black" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 rounded-full">
                  {cart.length}
                </span>
              )}
            </Link>
          )}
          {user ? (
            <Button onClick={handleSignOut}>Logout</Button>
          ) : (
            <Button asChild>
              <Link href="/auth/login">Login</Link>
            </Button>
          )}
        </div>

        {/* Tombol Hamburger (Mobile) */}
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-gray-700 hover:text-black"
          aria-label="Toggle menu"
          variant="ghost"
        >
          <Menu className="h-6 w-6" />
        </Button>
      </div>

      {/* Dropdown Menu Mobile */}
      {isOpen && (
        <div className="md:hidden bg-white border-t shadow-sm">
          <div className="flex flex-col space-y-4 py-4 px-4 text-gray-700 font-medium">
            <Link
              href="/"
              className="hover:text-black transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Beranda
            </Link>
            <Link
              href="/menu"
              className="hover:text-black transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Menu
            </Link>
            <Link
              href="/tentang-kami"
              className="hover:text-black transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Tentang Kami
            </Link>

            {user && (
              <Link
                href="/cart"
                className="flex items-center gap-2"
                onClick={() => setIsOpen(false)}
              >
                <ShoppingCart className="h-5 w-5" /> Keranjang
                {cart.length > 0 && (
                  <span className="ml-auto bg-red-500 text-white text-xs px-1.5 rounded-full">
                    {cart.length}
                  </span>
                )}
              </Link>
            )}

            {user ? (
              <Button onClick={handleSignOut} className="w-full">
                Logout
              </Button>
            ) : (
              <Button asChild className="w-full">
                <Link href="/auth/login">Login</Link>
              </Button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
