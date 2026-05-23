/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import TopContactBar from "./components/TopContactBar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import Treatments from "./components/Treatments";
import WhyChooseUs from "./components/WhyChooseUs";
import SmileTransformation from "./components/SmileTransformation";
import FacialAesthetics from "./components/FacialAesthetics";
import AppointmentForm from "./components/AppointmentForm";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import FaqSection from "./components/FaqSection";
import ContactLocation from "./components/ContactLocation";
import BlogTips from "./components/BlogTips";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import BottomMobileBar from "./components/BottomMobileBar";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [preselectedTreatment, setPreselectedTreatment] = useState<string | undefined>(undefined);

  // Dynamic Scroll spying to update active navbar state high-lights
  useEffect(() => {
    const handleScrollSpy = () => {
      const sections = [
        "hero",
        "about",
        "treatments",
        "facial-aesthetic",
        "why-choose-us",
        "transformations",
        "gallery",
        "faq",
        "contact",
      ];

      const scrollPosition = window.scrollY + 160; // offset index for sticky navigation headers

      for (const sect of sections) {
        const element = document.getElementById(sect);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sect);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScrollSpy);
    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, []);

  // Soft scrolls smoothly down to appointment section
  const handleScrollToBooking = (treatmentTitle?: string) => {
    if (treatmentTitle) {
      setPreselectedTreatment(treatmentTitle);
    }
    const element = document.getElementById("appointment-booking");
    if (element) {
      const offset = 76;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 antialiased font-sans pb-16 md:pb-0">
      
      {/* 1. Header & Top contact layers */}
      <TopContactBar onBookClick={() => handleScrollToBooking()} />
      <Navbar 
        activeSection={activeSection} 
        onBookClick={() => handleScrollToBooking()} 
      />

      {/* 2. Interactive Page Core sections */}
      <main className="flex-grow">
        
        {/* Banner hero with dynamic float badges */}
        <Hero 
          onBookClick={() => handleScrollToBooking()} 
          onExploreClick={() => {
            const el = document.getElementById("treatments");
            if (el) {
              window.scrollTo({
                top: el.offsetTop - 76,
                behavior: "smooth"
              });
            }
          }} 
        />

        {/* Brand overview narrative and statistics */}
        <AboutUs />

        {/* Treatments grid with categories and expansions modals */}
        <Treatments onBookClick={handleScrollToBooking} />

        {/* Specialized cosmetic Facial treatments section (Face Hospital aesthetics) */}
        <FacialAesthetics onBookClick={handleScrollToBooking} />

        {/* Trust features, painless policies, sterility parameters */}
        <WhyChooseUs />

        {/* Interactive Before/After visual comparison slide tools */}
        <SmileTransformation />

        {/* Booking Form with real-time validation and localized storage trackers */}
        <AppointmentForm preselectedTreatment={preselectedTreatment} />

        {/* Carousel verified Testimonies with Google ratings index badges */}
        <Testimonials />

        {/* Grid Virtual Tour gallery with detailed zoomed full-screen views */}
        <Gallery />

        {/* Diagnostic wellness Tips & Dental blog preview cards */}
        <BlogTips />

        {/* Custom Accordion FAQ block */}
        <FaqSection />

        {/* Address card, landmarks, directions, and Embedded live Google map */}
        <ContactLocation />

      </main>

      {/* 3. Footer Copyright notice lines */}
      <Footer onBookClick={() => handleScrollToBooking()} />

      {/* 4. Overlay Mobile bars & Float Chat triggers */}
      <FloatingWhatsApp />
      <BottomMobileBar onBookClick={() => handleScrollToBooking()} />

    </div>
  );
}
