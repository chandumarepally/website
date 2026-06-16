import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { LeadPopup } from "@/components/home/LeadPopup";
import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { TodaySpecialSection } from "@/components/home/TodaySpecialSection";
import { MenuSection } from "@/components/home/MenuSection";
import { Gallery } from "@/components/home/Gallery";
import { Reviews } from "@/components/home/Reviews";
import { HoursLocation } from "@/components/home/HoursLocation";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Spice Garden | Authentic North Indian Restaurant</title>
        <meta name="description" content="Experience authentic North Indian cuisine at Spice Garden. A neighborhood gem where every dish tells a story." />
      </Helmet>

      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        <About />
        <TodaySpecialSection />
        <MenuSection />
        <Gallery />
        <Reviews />
        <HoursLocation />
      </main>

      <Footer />
      <WhatsAppButton />
      <LeadPopup />
    </div>
  );
}
