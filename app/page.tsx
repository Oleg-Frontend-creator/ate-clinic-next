import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  HeroSection,
  AdvantagesSection,
  ServicesSection,
  DoctorsSection,
  PromotionsSection,
  GallerySection,
  TrustSection,
} from "@/components/sections/home";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <AdvantagesSection />
      <ServicesSection />
      <DoctorsSection />
      <PromotionsSection />
      <GallerySection />
      <TrustSection />
      <Footer />
    </main>
  );
}
