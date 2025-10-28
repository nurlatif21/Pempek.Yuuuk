import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import MenuList from "@/components/sections/MenuList";
import ContactSection from "@/components/sections/ContactSection";
import ReviewSection from "@/components/sections/ReviewSection";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Navigasi */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* Menu Section */}
      <MenuList />

      {/* Contact Section */}
      <ContactSection />

      {/* Review Section */}
      <ReviewSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
