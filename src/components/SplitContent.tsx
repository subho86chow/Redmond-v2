import { useState, useRef, useEffect, useCallback } from "react";
import { Plus, ShieldAlert, Sparkles, X, Check, Droplet } from "lucide-react";
import { popularDripsData, beautyTreatmentsData } from "../data";
import { motion, AnimatePresence } from "motion/react";
import { IVDrip } from "../types";
import GlassCard from "./GlassCard";

export default function SplitContent() {
  const [isDripCatalogOpen, setIsDripCatalogOpen] = useState(false);
  const [selectedDripDetails, setSelectedDripDetails] = useState<IVDrip | null>(null);

  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [scrollRange, setScrollRange] = useState(1200);
  const scrollRangeRef = useRef(1200);
  const [x, setX] = useState(0);
  const currentX = useRef(0);
  const touchStartX = useRef(0);
  const wheelMultiplier = useRef(4);

  useEffect(() => {
    const handleResize = () => {
      if (trackRef.current) {
        const trackWidth = trackRef.current.scrollWidth;
        const viewportWidth = window.innerWidth;
        const range = Math.max(0, trackWidth - viewportWidth + 80);
        scrollRangeRef.current = range;
        setScrollRange(range);
        const scrollBudget = window.innerHeight * 0.2;
        wheelMultiplier.current = scrollBudget > 0 ? range / scrollBudget : 4;
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleWheel = useCallback((e: WheelEvent) => {
    const maxTranslate = -scrollRangeRef.current;
    const prev = currentX.current;
    const next = Math.max(maxTranslate, Math.min(0, prev - e.deltaY * wheelMultiplier.current));
    if ((prev > maxTranslate && e.deltaY > 0) || (prev < 0 && e.deltaY < 0)) {
      e.preventDefault();
      currentX.current = next;
      setX(next);
    }
  }, []);

  const handleTouchStart = useCallback((e: TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  }, []);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    const maxTranslate = -scrollRangeRef.current;
    const prev = currentX.current;
    const deltaX = (touchStartX.current - e.touches[0].clientX) * wheelMultiplier.current;
    const next = Math.max(maxTranslate, Math.min(0, prev - deltaX));
    if ((prev > maxTranslate && deltaX > 0) || (prev < 0 && deltaX < 0)) {
      e.preventDefault();
      touchStartX.current = e.touches[0].clientX;
      currentX.current = next;
      setX(next);
    }
  }, []);

  // Attach listeners to the sticky container
  useEffect(() => {
    const sticky = stickyRef.current;
    if (!sticky) return;

    sticky.addEventListener("wheel", handleWheel, { passive: false });
    sticky.addEventListener("touchstart", handleTouchStart, { passive: true });
    sticky.addEventListener("touchmove", handleTouchMove, { passive: false });

    return () => {
      sticky.removeEventListener("wheel", handleWheel);
      sticky.removeEventListener("touchstart", handleTouchStart);
      sticky.removeEventListener("touchmove", handleTouchMove);
    };
  }, [handleWheel, handleTouchStart, handleTouchMove]);

  return (
    <section
      id="iv-menu"
      ref={sectionRef}
      className="relative h-[90vh] bg-transparent scroll-mt-14"
    >
      <div
        ref={stickyRef}
        className="sticky top-0 left-0 w-full h-screen flex flex-col justify-center overflow-hidden"
      >
        <div className="w-full px-5 sm:px-10 lg:px-20 py-8 flex flex-col space-y-8">
          
          {/* Header */}
          <div className="flex flex-col space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-white/70">
              Vascular Infusions
            </span>
            <h3
              id="popular-drips-title"
              className="text-display text-xl sm:text-3.5xl lg:text-4xl font-extrabold text-white tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]"
            >
              Most Popular IV Drips
            </h3>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-bold max-w-xl drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
              Scroll down to discover our cell-level wellness formulations, engineered for bioavailability and recovery.
            </p>
          </div>

          {/* Sliding Cards Track */}
          <div className="relative w-full">
            <motion.div
              ref={trackRef}
              style={{ x }}
              className="flex gap-5 w-fit flex-nowrap py-4 pr-20"
            >
              {popularDripsData.map((drip: IVDrip, index: number) => (
                <div
                  key={drip.id}
                  className="shrink-0 w-[290px] sm:w-[325px] h-[250px]"
                >
                  <GlassCard
                    id={`iv-drip-card-${index}`}
                    onClick={() => setSelectedDripDetails(drip)}
                    intensity="medium"
                    glowColor="neutral"
                    className="group p-6 flex flex-col justify-between cursor-pointer h-full border border-white/20 hover:border-cta-red/40 transition-colors"
                  >
                    <div className="space-y-3"> 
                      <h4 className="text-display text-base font-bold text-white leading-snug group-hover:text-white transition-colors duration-200">
                        {drip.name}
                      </h4>
                      <p className="text-xs text-white line-clamp-3 leading-relaxed font-light">
                        {drip.description}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap gap-1 items-center">
                      <span className="text-sm font-mono font-bold text-neutral-900 bg-white/70 shadow-sm border border-neutral-200 px-2.5 py-0.5 rounded-full">
                        {drip.price}
                      </span>
                      <span className="text-[10px] font-mono text-white font-bold ml-auto group-hover:translate-x-1 transition-transform">
                        Details →
                      </span>
                    </div>
                  </GlassCard>
                </div>
              ))}

              {/* "+ view all" Card */}
              <div className="shrink-0 w-[290px] sm:w-[325px] h-[250px]">
                <GlassCard
                  id="iv-drip-card-view-all"
                  onClick={() => setIsDripCatalogOpen(true)}
                  intensity="low"
                  glowColor="blush"
                  className="group p-6 flex flex-col items-center justify-center text-center cursor-pointer h-full border-dashed border-[#EDB7AF]/80"
                >
                  <div className="w-11 h-11 rounded-full bg-white/80 flex items-center justify-center text-red shadow-sm mb-3 group-hover:scale-105 transition-transform duration-300">
                    <Plus className="w-5.5 h-5.5 animate-pulse" />
                  </div>
                  <h4 className="text-display text-lg font-extrabold text-white">
                    + View All
                  </h4>
                  <p className="text-xs text-white px-4 mt-2 font-light">
                    Browse our full inventory of therapeutic vitamin boosts and target detox cocktails.
                  </p>
                  <span className="text-[10px] font-mono tracking-widest text-white font-bold uppercase mt-4 group-hover:underline">
                    Open Catalog Menu
                  </span>
                </GlassCard>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Full Catalog Overlay */}
      <AnimatePresence>
        {isDripCatalogOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
            <div className="absolute inset-0" onClick={() => setIsDripCatalogOpen(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl z-10 border border-light-blush/30 m-auto flex flex-col max-h-[85vh]"
            >
              <div className="bg-cta-red p-6 text-white flex justify-between items-center flex-shrink-0">
                <div className="flex items-center space-x-2">
                  <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center text-white">
                    <Droplet className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-display text-lg sm:text-xl font-extrabold tracking-tight">
                      Therapeutic Treatment Menu
                    </h4>
                    <p className="text-[10px] sm:text-xs text-white/80 font-mono tracking-wider uppercase">
                      Comprehensive Protocols / Medical Grade 2026
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsDripCatalogOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white font-bold transition-all cursor-pointer"
                  aria-label="Close Catalog"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto space-y-8 bg-white">
                <div className="space-y-4">
                  <h5 className="text-[11px] font-mono tracking-widest uppercase font-extrabold text-primary-red border-b border-light-blush/20 pb-1.5 flex items-center">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary-red mr-2" />
                    Hydration & Nutrient Infusion protocols (IV Menu)
                  </h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {popularDripsData.map((drip, idx) => (
                      <div key={idx} className="bg-white p-5 rounded-2xl border border-light-blush/10 shadow-sm hover:border-cta-red/3s transition-all flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-center mb-1.5">
                            <span className="text-[9px] font-mono font-extrabold tracking-wider bg-primary-red/10 text-primary-red px-2 py-0.5 rounded uppercase">
                              {drip.tag}
                            </span>
                            <span className="text-xs font-mono font-extrabold text-neutral-900">{drip.price}</span>
                          </div>
                          <h6 className="text-sm font-bold text-neutral-950">{drip.name}</h6>
                          <p className="text-xs text-warm-muted mt-1 leading-relaxed">{drip.description}</p>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-1">
                          {drip.benefits.map((b, bIdx) => (
                            <span key={bIdx} className="text-[9px] text-neutral-700 bg-neutral-100 px-2 py-0.5 rounded leading-none flex items-center">
                              <Check className="w-2.5 h-2.5 text-cta-red mr-1" />
                              {b}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <h5 className="text-[11px] font-mono tracking-widest uppercase font-extrabold text-primary-red border-b border-light-blush/20 pb-1.5 flex items-center">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary-red mr-2" />
                    Advanced Aesthetic Dermatology Menu
                  </h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {beautyTreatmentsData.map((treatment, idx) => (
                      <div key={idx} className="bg-white p-5 rounded-2xl border border-light-blush/10 shadow-sm flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-center mb-1.5">
                            <span className="text-[9px] font-mono font-extrabold tracking-wider bg-[#CD3134]/15 text-[#CD3134] px-2 py-0.5 rounded uppercase">
                              Dermatology Grade
                            </span>
                          </div>
                          <h6 className="text-sm font-bold text-neutral-950">{treatment.name}</h6>
                          <span className="text-[9.5px] font-mono text-warm-muted/60 lowercase italic">{treatment.tagline}</span>
                          <p className="text-xs text-warm-muted mt-1.5 leading-relaxed">{treatment.description}</p>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-1">
                          {treatment.benefits.map((b, bIdx) => (
                            <span key={bIdx} className="text-[9px] text-neutral-700 bg-neutral-100 px-2 py-0.5 rounded leading-none flex items-center">
                              <Sparkles className="w-2.5 h-2.5 text-cta-red mr-1" />
                              {b}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="bg-neutral-100 px-6 py-4 border-t border-neutral-200 text-center text-[10px] text-warm-muted flex items-center justify-center space-x-2 flex-shrink-0">
                <ShieldAlert className="w-3.5 h-3.5 text-primary-red mr-1 flex-shrink-0" />
                <span>
                  All formulations are prepared in sterile class II environments under laminar hoods. Personal results may vary based on laboratory screenings.
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedDripDetails && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="absolute inset-0" onClick={() => setSelectedDripDetails(null)} />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-md bg-white border border-light-blush/20 rounded-2xl p-6 sm:p-8 z-10 shadow-2xl"
            >
              <button
                onClick={() => setSelectedDripDetails(null)}
                className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-950 transition-colors cursor-pointer text-xl"
              >
                ×
              </button>
              <div className="space-y-4">
                <span className="inline-flex px-3 py-1 rounded bg-[#CD3134]/10 text-xs font-mono font-extrabold text-[#CD3134]">
                  {selectedDripDetails.tag} infusion
                </span>
                <h4 className="text-display text-xl sm:text-2xl font-bold text-neutral-900 leading-tight">
                  {selectedDripDetails.name}
                </h4>
                <p className="text-xs sm:text-sm text-warm-muted leading-relaxed">
                  {selectedDripDetails.description}
                </p>
                <div className="pt-3 border-t border-neutral-100">
                  <span className="text-[10px] font-mono text-neutral-400 uppercase font-semibold">
                    Signature Benefits
                  </span>
                  <div className="grid grid-cols-1 gap-2 mt-2">
                    {selectedDripDetails.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center text-xs text-neutral-700">
                        <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 mr-2 flex-shrink-0">
                          <Check className="w-3 h-3" />
                        </div>
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-neutral-100 mt-6">
                  <div className="flex flex-col">
                    <span className="text-[9.5px] font-mono text-warm-muted/70 uppercase">
                      Pricing Tier
                    </span>
                    <span className="text-lg font-mono font-extrabold text-neutral-900">
                      {selectedDripDetails.price}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedDripDetails(null);
                      const el = document.getElementById("reserve-your-slot");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="bg-[#CD3134] hover:bg-deep-red text-white py-2.5 px-5 rounded-full text-xs sm:text-sm font-bold shadow-sm shadow-primary-red/20 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    Select & Book Drip
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
