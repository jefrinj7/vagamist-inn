import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Preloader from "@/components/resort/Preloader";
import Navbar from "@/components/resort/Navbar";
import Hero from "@/components/resort/Hero";
import AboutUs from "@/components/resort/AboutUs";
import Rooms from "@/components/resort/Rooms";
import Facilities from "@/components/resort/Facilities";
import BanquetHallTeaser from "@/components/resort/BanquetHallTeaser";
import AdventureServices from "@/components/resort/AdventureServices";
import GuestConveniences from "@/components/resort/GuestConveniences";
import Testimonials from "@/components/resort/Testimonials";
import NearbyAttractions from "@/components/resort/NearbyAttractions";
import Gallery from "@/components/resort/Gallery";
import ContactUs from "@/components/resort/ContactUs";
import Footer from "@/components/resort/Footer";
import FloatingButtons from "@/components/resort/FloatingButtons";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (state?.scrollTo) {
      const el = document.querySelector(state.scrollTo);
      if (el) {
        // We wait for components to mount and potentially for the preloader to clear
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
        }, 150);
      }
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-background">
      <Preloader />
      <Navbar />
      <Hero />
      <AboutUs />
      <Rooms />
      <Facilities />
      <BanquetHallTeaser />
      <AdventureServices />
      <GuestConveniences />
      <Testimonials />
      <NearbyAttractions />
      <Gallery />
      <ContactUs />
      <Footer />
      <FloatingButtons />
    </div>
  );
};

export default Index;
