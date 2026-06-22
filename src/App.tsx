import { useState, useEffect } from "react";
import { ShaderGradient, ShaderGradientCanvas } from "@shadergradient/react";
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
      {/* ── FIXED FULL-PAGE SHADER GRADIENT BACKGROUND ── */}
      <div
        aria-hidden="true"
        className="fixed inset-0 w-full h-full z-0 pointer-events-none"
      >
        <ShaderGradientCanvas
          style={{ width: "100%", height: "100%" }}
          pointerEvents="none"
          envBasePath="https://ruucm.github.io/shadergradient/ui@0.0.0/assets/hdr/"
        >
        <ShaderGradient
          animate="on"
          axesHelper="off"
          brightness={1.2}
          cAzimuthAngle={180}
          cDistance={3.6}
          cPolarAngle={90}
          cameraZoom={1}
          color1="#CE615A"
          color2="#F5C4BE"
          color3="#F5C4BE"
          destination="onCanvas"
          embedMode="off"
          envPreset="city"
          format="gif"
          fov={45}
          frameRate={10}
          gizmoHelper="hide"
          grain="off"
          lightType="3d"
          pixelDensity={1}
          positionX={-1.4}
          positionY={0}
          positionZ={0}
          range="disabled"
          rangeEnd={40}
          rangeStart={0}
          reflection={0.1}
          rotationX={0}
          rotationY={10}
          rotationZ={50}
          shader="defaults"
          type="plane"
          uAmplitude={1}
          uDensity={1.3}
          uFrequency={5.5}
          uSpeed={0.4}
          uStrength={4}
          uTime={0}
          wireframe={false}
        />
        </ShaderGradientCanvas>
      </div>

      {/* Ambient glow overlay */}
      <div className="fixed inset-0 hero-ambient-glow z-[1]" />

      {/* Vertical lines pattern */}
      <div className="fixed inset-0 hero-vertical-lines opacity-25 z-[1]" />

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

