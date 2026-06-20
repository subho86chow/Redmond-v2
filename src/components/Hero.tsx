import { ArrowUpRight, Star, Calendar, Activity } from "lucide-react";
import { motion, type Easing } from "motion/react";
import GlassCard from "./GlassCard";

const EASE_OUT: Easing = [0.22, 0.61, 0.36, 1];

interface HeroProps {
  onBookDripClick: () => void;
}

function RatingStars({ className }: { className?: string }) {
  return (
    <div className={`flex text-amber-400 ${className ?? ""}`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="w-3.5 h-3.5 fill-current" />
      ))}
    </div>
  );
}

// Gentle floating animation parameters for supporting UI cards
const floatAnimation1 = {
  animate: {
    y: [0, -10, 0],
  },
  transition: {
    duration: 6,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

const floatAnimation2 = {
  animate: {
    y: [0, 8, 0],
  },
  transition: {
    duration: 5.5,
    repeat: Infinity,
    ease: "easeInOut" as const,
    delay: 1.2,
  },
};

export default function Hero({ onBookDripClick }: HeroProps) {
  const scrollToBottom = () => {
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
  };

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
        <div className="absolute inset-0 z-[3] flex items-center justify-center pointer-events-none select-none">
          <motion.h1
            className="text-display text-white tracking-tight leading-[0.8] select-none text-[clamp(4.5rem,8vw,7rem)] lg:text-[clamp(6.5rem,11vw,11.5rem)] font-bold text-center w-[58vw]"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE_OUT }}
          >
            <span className="block text-left pl-[4%]">SADA</span>
            <span className="block text-right pr-[4%] mt-[16vh] lg:mt-[18vh] italic font-semibold">SUNDAR RAHO</span>
          </motion.h1>
        </div>

        {/* ── LAYER 3: Model (Taller Scale, Overlapped) ── */}
        <div className="absolute inset-0 z-[2] flex items-end justify-center pointer-events-none select-none">
          <motion.div
            className="relative h-[72vh] lg:h-[87vh]"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: EASE_OUT }}
            style={{
              marginLeft: "15%",
            }}
          >
            <img
              src="/hero.png"
              alt="Editorial Model"
              className="h-full w-auto object-contain"
              style={{
                filter: "drop-shadow(0 25px 60px rgba(0,0,0,0.65))",
                maskImage: "linear-gradient(to bottom, black 75%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(to bottom, black 75%, transparent 100%)",
              }}
            />
          </motion.div>
        </div>

        {/* ── LAYER 4 & 6: Grid Content & Floating Cards ── */}
        <div className="grid grid-cols-12 gap-6 lg:gap-8 items-center h-full w-full relative z-[10] mt-[2vh] lg:mt-0">
          
          {/* Columns 1-6 (Tablet) / 1-5 (Desktop): Content Area (Bottom Left side) */}
          <div className="col-span-6 lg:col-span-4 flex flex-col justify-end self-end h-full max-w-[480px] space-y-6 pb-6 lg:pb-10">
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
            
            {/* Floating Card 1 */}
            <motion.div
              variants={{
                hidden: { opacity: 0, x: 20 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.6, delay: 0.6 } },
              }}
              initial="hidden"
              animate="visible"
              {...floatAnimation1}
              className="w-[200px] lg:w-[240px] pointer-events-auto"
            >
              <GlassCard intensity="medium" glowColor="blush" className="p-4 border-white/10 hover:border-white/20">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-primary-red/10 border border-primary-red/20 flex items-center justify-center text-primary-red">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-[9px] uppercase tracking-wider text-white/40 font-semibold font-mono">Availability</h4>
                    <p className="text-[11px] font-semibold text-white/90">Next Slots Today</p>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <button
                    onClick={onBookDripClick}
                    className="w-full flex items-center justify-between text-[10px] bg-white/5 hover:bg-white/10 transition-colors p-2 rounded-lg cursor-pointer border border-white/5"
                  >
                    <span className="text-white/60">03:30 PM</span>
                    <span className="text-primary-red font-semibold text-[9px] uppercase tracking-wide">Select</span>
                  </button>
                  <button
                    onClick={onBookDripClick}
                    className="w-full flex items-center justify-between text-[10px] bg-white/5 hover:bg-white/10 transition-colors p-2 rounded-lg cursor-pointer border border-white/5"
                  >
                    <span className="text-white/60">05:15 PM</span>
                    <span className="text-primary-red font-semibold text-[9px] uppercase tracking-wide">Select</span>
                  </button>
                </div>
              </GlassCard>
            </motion.div>

            {/* Floating Card 2 */}
            <motion.div
              variants={{
                hidden: { opacity: 0, x: 20 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.6, delay: 0.7 } },
              }}
              initial="hidden"
              animate="visible"
              {...floatAnimation2}
              className="w-[200px] lg:w-[240px] pointer-events-auto"
            >
              <GlassCard intensity="medium" glowColor="neutral" className="p-4 border-white/10 hover:border-white/20">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[9px] font-mono uppercase tracking-widest text-white/30">Active Protocol</span>
                  <span className="flex h-1.5 w-1.5 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                  </span>
                </div>
                <h3 className="text-xs font-semibold text-white mb-1">NAD+ Longevity Drip</h3>
                <p className="text-[10px] text-white/50 leading-relaxed mb-3">Mitochondrial Repair & Cognitive Clarity</p>
                <div className="flex justify-between items-center text-[9px] font-mono text-white/40 pt-2 border-t border-white/5">
                  <span>Formula v4.8</span>
                  <span className="text-white/80">99.8% Purity</span>
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════ */}
      {/* MOBILE COMPOSITION (320px - 767px)          */}
      {/* ════════════════════════════════════════════ */}
      <div className="flex md:hidden flex-col w-full h-full overflow-y-auto px-6 pt-24 pb-8 space-y-7 relative z-[5]">
        
        {/* 1. Description */}
        <motion.div
          className="max-w-sm"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p className="text-sm text-white/70 font-light leading-relaxed">
            Red Monk is a premium clinical sanctuary merging advanced cellular optimization, longevity protocols, and medical aesthetics to restore systemic vitality.
          </p>
        </motion.div>

        {/* 2. CTA */}
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <button
            onClick={onBookDripClick}
            className="group bg-white hover:bg-white/90 text-black font-semibold px-6 py-3 rounded-full text-xs tracking-wide transition-all duration-300 flex items-center gap-2 cursor-pointer"
          >
            <span>Book an Appointment</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </motion.div>

        {/* 3. Tags */}
        <motion.div
          className="flex flex-wrap gap-2"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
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

        {/* 4. Headline */}
        <motion.div
          className="text-center py-4 relative z-[2] pointer-events-none"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <h1 className="text-display font-bold leading-[0.85] text-white text-[clamp(2.8rem,10vw,4.5rem)] tracking-tight drop-shadow-2xl">
            <span className="block font-display">SADA</span>
            <span className="block font-display mt-1.5 italic font-semibold">SUNDAR RAHO</span>
          </h1>
        </motion.div>

        {/* 5. Model */}
        <motion.div
          className="flex justify-center w-full -mt-[12vh] overflow-visible flex-shrink-0 relative z-[1]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="w-[170vw] sm:w-[150vw] flex-shrink-0 relative overflow-visible flex justify-center pointer-events-none">
            <img
              src="/hero.png"
              alt="Editorial Model"
              className="w-full h-auto object-contain max-w-none"
              style={{
                filter: "drop-shadow(0 15px 35px rgba(0,0,0,0.5))",
                maskImage: "linear-gradient(to bottom, black 80%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(to bottom, black 80%, transparent 100%)",
              }}
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
