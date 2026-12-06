import { Header, TopBar } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MenuCategoryNav, SajjiSection } from "@/components/SajjiMenu";
import {
  DealsSection,
  FriesSection,
  SidesSection,
  DrinksSection,
  GallerySection,
  AppSection,
  WhySection,
  LocationSection,
  Footer,
  MobileStickyBar,
} from "@/components/Sections";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FFFBF5] pb-24 font-sans text-[#2A1D0D] antialiased selection:bg-[#FFDD00] selection:text-[#120E0A] md:pb-12">
      <TopBar />
      <Header />
      <main>
        <Hero />
        {/* Wrapper keeps the category bar pinned across every menu section */}
        <div>
          <MenuCategoryNav />
          <SajjiSection />
          <DealsSection />
          <FriesSection />
          <SidesSection />
          <DrinksSection />
        </div>
        <AppSection />
        <GallerySection />
        <WhySection />
        <LocationSection />
      </main>
      <Footer />
      <MobileStickyBar />
    </div>
  );
}
