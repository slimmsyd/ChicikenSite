import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Philosophy from "@/components/Philosophy";
import Protocol from "@/components/Protocol";
import MenuPreview from "@/components/MenuPreview";
import Reviews from "@/components/Reviews";
import Catering from "@/components/Catering";
import HoursLocation from "@/components/HoursLocation";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <Philosophy />
      <Protocol />
      <MenuPreview />
      <Reviews />
      <Catering />
      <HoursLocation />
      <Footer />
    </main>
  );
}
