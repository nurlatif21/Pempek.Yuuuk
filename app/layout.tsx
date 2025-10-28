import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { CartProvider } from "@/components/CartContext";
import { Toaster } from "sonner";

const defaultUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(defaultUrl),
  title: {
    default: "Pempek.Yuuuk",
    template: "%s | Pempek.Yuuuk",
  },
  description:
    "Rasakan kelezatan pempek legendaris dengan resep turun-temurun, dibuat dengan cinta dan bahan pilihan terbaik.",
  openGraph: {
    title: "Pempek.Yuuuk",
    description:
      "Nikmati pempek terenak khas Palembang — lembut, gurih, dan penuh cita rasa autentik.",
    url: defaultUrl,
    siteName: "Pempek.Yuuuk",
    images: [
      {
        url: "/images/pempek-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Pempek.Yuuuk",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  display: "swap",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${geistSans.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <CartProvider>{children}</CartProvider>
          <Toaster richColors position="bottom-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
