import { ArrowUpRight, ChevronDown } from "lucide-react";
import { motion, type Easing } from "motion/react";
import HeroModel from "./HeroModel";

const EASE_OUT: Easing = [0.22, 0.61, 0.36, 1];

interface HeroProps {
  onBookDripClick: () => void;
}

export default function Hero({ onBookDripClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-transparent flex flex-col justify-between"
      style={{
        height: "100vh",
        minHeight: "650px",
      }}
    >

      {/* ── LAYER 1: Background & Glows (Reduced Intensity) ── */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 55% 50%, rgba(255,255,255,0.035) 0%, rgba(255,255,255,0.01) 40%, transparent 65%)",
        }}
      />

      {/* ════════════════════════════════════════════ */}
      {/* DESKTOP & TABLET COMPOSITION (md+)           */}
      {/* ════════════════════════════════════════════ */}
      <div className="hidden md:flex flex-col justify-between w-full h-full relative z-[2] px-12 lg:px-[clamp(80px,8vw,120px)] pt-[clamp(90px,9vh,120px)] pb-[clamp(50px,5vh,70px)]">
        
        {/* ── LAYER 2: Main Headline ── */}
        <div className="absolute inset-0 z-[3] flex items-start justify-start pl-6 sm:pl-10 lg:pl-[clamp(80px,8vw,120px)] pt-[clamp(20vh,20vh,100px)] md:pt-[clamp(50vh,30vh,30vh)] lg:pt-[clamp(20vh,20vh,100px)] pointer-events-none select-none">
          <motion.h1
            className="text-display text-white tracking-tight leading-[0.8] select-none text-[clamp(4.5rem,8vw,7rem)] lg:text-[clamp(6.5rem,8vw,11.5rem)] font-bold text-left w-[58vw]"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE_OUT }}
          >
            <span className="block font-semibold">SADA</span>
            <span className="block font-semibold">SUNDAR</span>
            <span className="block font-semibold">RAHO</span>
          </motion.h1>
        </div>

        {/* ── LAYER 3: 3D Model (Rotating IV Object) ── */}
        <div className="absolute inset-0 z-[2] flex items-end justify-center pointer-events-none select-none">
          <motion.div
            className="relative top-[5%] h-[82vh] lg:h-[130vh] w-full pointer-events-auto"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: EASE_OUT }}
            style={{
              marginLeft: "45%",
            }}
          >
            <HeroModel className="relative h-full w-full" />
          </motion.div>
        </div>

        {/* ── LAYER 4 & 6: Grid Content & Floating Cards ── */}
        <div className="grid grid-cols-12 gap-6 lg:gap-8 items-end h-full w-full relative z-[10] mt-[2vh] lg:mt-0">

          {/* Columns 1-6 (Tablet) / 1-5 (Desktop): Content Area (Bottom Left side) */}
          <div className="col-span-6 lg:col-span-4 flex flex-col items-start self-end max-w-[480px] space-y-8 pb-6 lg:pb-10 pt-[clamp(24px,3.6vh,48px)]">
            <motion.p
              className="text-sm lg:text-base text-white/70 leading-relaxed font-light tracking-tight text-left"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: EASE_OUT }}
            >
              We merge clinical precision with high-end aesthetic therapeutics to optimize cellular wellness and vitality.
            </motion.p>

            <motion.div
              className="flex items-center gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6, ease: EASE_OUT }}
            >
              <button
                onClick={onBookDripClick}
                className="group bg-white hover:bg-white/90 text-black font-semibold px-7 py-3.5 rounded-full text-xs lg:text-sm tracking-wide transition-all duration-300 flex items-center gap-2 cursor-pointer shadow-lg shadow-white/5"
              >
                <span>Book an Appointment</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </motion.div>
          </div>

          {/* Columns 7-8: Open Spacer for Model overlap */}
          <div className="hidden lg:block lg:col-span-3 pointer-events-none" />

          {/* Columns 7-12 (Tablet) / 9-12 (Desktop): Supporting UI / Floating Cards (Layer 6) */}
          <div className="col-span-6 lg:col-span-4 flex flex-row lg:flex-col items-center lg:items-end justify-end lg:justify-center gap-4 lg:gap-6 h-full pointer-events-none">
          </div>
        </div>

        {/* ── LAYER 7: Scroll Down Indicator ── */}
        <motion.a
          href="#projects"
          aria-label="Scroll down"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[20] flex flex-col items-center gap-1.5 text-white/60 hover:text-white transition-colors pointer-events-auto"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.0, ease: EASE_OUT }}
        >
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] font-medium">
            Scroll Down
          </span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.5} />
          </motion.span>
        </motion.a>
      </div>

      {/* ════════════════════════════════════════════ */}
      {/* MOBILE COMPOSITION (320px - 767px)          */}
      {/* ════════════════════════════════════════════ */}
      <div className="flex md:hidden flex-col w-full h-full overflow-hidden px-6 pt-20 pb-8 space-y-4 relative z-[5]">

        {/* 1. Tags (top, below nav) */}
        <motion.div
          className="flex flex-wrap justify-center gap-2"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {["Cellular Optimization", "Medical Aesthetics", "Longevity Protocols"].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-[10px] uppercase tracking-wider bg-white/5 border border-white/10 text-white/60 font-mono"
            >
              {tag}
            </span>
          ))}
        </motion.div>

        {/* 2. 3D Model */}
        <motion.div
          className="flex justify-center w-full overflow-hidden flex-shrink-0 relative z-[1] -mt-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
        >
          <div className="w-full h-[50vh] flex-shrink-0 relative overflow-hidden flex justify-center pointer-events-auto">
            <HeroModel className="relative h-full w-full" />
          </div>
        </motion.div>

        {/* 3. Headline */}
        <motion.div
          className="text-center pt-4 relative z-[2] pointer-events-none"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <h1 className="text-display font-bold leading-[0.85] text-white text-[clamp(2.8rem,10vw,4.5rem)] tracking-tight drop-shadow-2xl">
            <span className="block font-display">SADA</span>
            <span className="block font-display mt-1.5 italic font-semibold">SUNDAR RAHO</span>
          </h1>
        </motion.div>

        {/* 4. Appointment (description + CTA) */}
        <motion.div
          className="flex flex-col items-center gap-4 text-center max-w-sm mx-auto"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
        >
          <p className="text-sm text-white/70 font-light leading-relaxed">
            Red Monk is a premium clinical sanctuary merging advanced cellular optimization, longevity protocols, and medical aesthetics to restore systemic vitality.
          </p>
          <button
            onClick={onBookDripClick}
            className="group bg-white hover:bg-white/90 text-black font-semibold px-6 py-3 rounded-full text-xs tracking-wide transition-all duration-300 flex items-center gap-2 cursor-pointer"
          >
            <span>Book an Appointment</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </motion.div>

        {/* Scroll Down Indicator */}
        <motion.a
          href="#projects"
          aria-label="Scroll down"
          className="flex flex-col items-center gap-1.5 text-white/60 hover:text-white transition-colors pointer-events-auto pt-2"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.0, ease: EASE_OUT }}
        >
          <span className="text-[10px] uppercase tracking-[0.25em] font-medium">
            Scroll Down
          </span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-4 h-4" strokeWidth={1.5} />
          </motion.span>
        </motion.a>

      </div>
    </section>
  );
}
