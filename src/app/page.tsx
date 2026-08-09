import { Header, TopBar } from "@/components/Header";
import { Hero } from "@/components/Hero";
import {
  DealsSection,
  SajjiSection,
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
    <>
      <TopBar />
      <Header />
      <main className="pb-16 sm:pb-0">
        <Hero />
        <DealsSection />
        <SajjiSection />
        <FriesSection />
        <SidesSection />
        <DrinksSection />
        <GallerySection />
        <AppSection />
        <WhySection />
        <LocationSection />
      </main>
      <Footer />
      <MobileStickyBar />
    </>
  );
}
