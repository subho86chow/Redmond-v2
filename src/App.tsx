import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Services from "./components/Services";
import StatsBanner from "./components/StatsBanner";
import SplitContent from "./components/SplitContent";
import MeetTeam from "./components/MeetTeam";
import Testimonials from "./components/Testimonials";
import PreFooter from "./components/PreFooter";
import Footer from "./components/Footer";
import AnimatedSection from "./components/AnimatedSection";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  // Dynamically highlight active section based on scroll offsets
  useEffect(() => {
    const sections = [
      "home",
      "services",
      "iv-menu",
      "beauty-treatments",
      "about",
      "team",
      "journal",
      "reserve-your-slot",
    ];

    const cache = sections
      .map((id) => ({ id, el: document.getElementById(id) }))
      .filter((entry): entry is { id: string; el: HTMLElement } => entry.el !== null);

    let rafId: number | null = null;
    let lastActive = "home";

    const updateActiveSection = () => {
      rafId = null;
      const currentScrollY = window.scrollY + 100;

      for (const { id, el } of cache) {
        const top = el.offsetTop;
        const height = el.offsetHeight;
        if (currentScrollY >= top && currentScrollY < top + height) {
          if (id !== lastActive) {
            lastActive = id;
            setActiveSection(id);
          }
          return;
        }
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateActiveSection);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleBookNowScroll = () => {
    const targetElement = document.getElementById("reserve-your-slot");
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative text-white antialiased flex flex-col selection:bg-primary-red/30 selection:text-white overflow-x-hidden bg-black">
      {/* ── FIXED FULL-PAGE BACKGROUND ── */}
      {/* Desktop/Tablet */}
      <img
        src="/bg-big.png"
        alt=""
        aria-hidden="true"
        className="hidden md:block fixed inset-0 w-full h-full object-cover object-center z-0"
      />
      {/* Mobile */}
      <img
        src="/bg-mobile.png"
        alt=""
        aria-hidden="true"
        className="block md:hidden fixed inset-0 w-full h-full object-cover object-center z-0"
      />

      {/* Ambient glow overlay */}
      <div className="fixed inset-0 hero-ambient-glow z-[1]" />

      {/* Vertical lines pattern */}
      <div className="fixed inset-0 hero-vertical-lines opacity-25 z-[1]" />

      {/* Cinematic vignette */}
      <div
        className="fixed inset-0 pointer-events-none z-[1]"
        style={{
          boxShadow: `
            inset 0 0 120px rgba(0,0,0,0.85),
            inset 0 0 300px rgba(0,0,0,0.5),
            inset 0 0 600px rgba(0,0,0,0.3)
          `,
        }}
      />

      {/* Dark gradient overlays for readability */}
      <div className="fixed inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/30 pointer-events-none z-[1]" />
      <div className="fixed inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none z-[1]" />

      {/* Content layered above background */}
      <div className="relative z-10 flex flex-col min-h-screen">

        {/* Premium Sticky Header */}
        <Header onBookNowClick={handleBookNowScroll} activeSection={activeSection} />

        {/* Main Structural Flow */}
        <main className="flex-grow">
          <Hero onBookDripClick={handleBookNowScroll} />

          <Projects />

          <AnimatedSection delay={0.05}>
            <Services />
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <StatsBanner />
          </AnimatedSection>

          <SplitContent />

          <MeetTeam />

          <AnimatedSection delay={0.1}>
            <Testimonials />
          </AnimatedSection>

          <AnimatedSection delay={0.05}>
            <PreFooter />
          </AnimatedSection>
        </main>

        {/* Footer clearances & glow-wave bottom border ribbons */}
        <Footer />
      </div>
    </div>
  );
}

