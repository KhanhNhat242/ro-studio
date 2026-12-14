import Header from "@/components/sections/Header";
import PromoBanner from "@/components/sections/PromoBanner";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import WhyRo from "@/components/sections/WhyRo";
import Pricing from "@/components/sections/Pricing";
import Gallery from "@/components/sections/Gallery";
import Testimonials from "@/components/sections/Testimonials";
import BookingForm from "@/components/sections/BookingForm";
import Locations from "@/components/sections/Locations";
import Footer from "@/components/sections/Footer";
import FloatingContact from "@/components/ui/FloatingContact";
import RevealObserver from "@/components/ui/RevealObserver";

/** Landing one-page — thứ tự section theo docs/REQUIREMENTS.md §9 */
export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Màn hình đầu: hero = 1 màn hình (trừ header), từ 1680px giới hạn 44rem (thang rem đã phóng to) để màn hình lớn không bị hero quá cao */}
        <div className="flex min-h-[calc(100svh-var(--header-h))] min-[1680px]:min-h-[min(calc(100svh-var(--header-h)),44rem)] flex-col">
          <Hero />
        </div>
        <PromoBanner />
        <Services />
        <WhyRo />
        <Pricing />
        <Gallery />
        <Testimonials />
        <BookingForm />
        <Locations />
      </main>
      <Footer />
      <FloatingContact />
      <RevealObserver />
    </>
  );
}
