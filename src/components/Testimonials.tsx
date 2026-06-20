import { motion } from "motion/react";
import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";
import type { TestimonialItem } from "@/components/ui/testimonials-columns-1";

const testimonials: TestimonialItem[] = [
  {
    text: "The NAD+ drip completely restored my circadian rhythm and vanished the brain fog I suffered from for eighteen months. The sterile clinic is incredibly beautiful too.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100&h=100",
    name: "Aishwarya Sen",
    role: "NAD+ Cellular Longevity",
  },
  {
    text: "Being a frequent international traveler, their Myers' Cleanse IV is my permanent secret weapon. I head straight here from Mumbai airport to avoid jetlag entirely.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100",
    name: "Vikram Malhotra",
    role: "The Monk's Elixir (Myers')",
  },
  {
    text: "As a fellow medical professional, I'm extremely impressed by Dr. Ashim's patient pre-screening standards. The clinical sterile precision is absolutely flawless.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=100&h=100",
    name: "Dr. Priya Chawla",
    role: "Glutathione Radiance Drip",
  },
  {
    text: "The dermal fillers and PRP therapy by Mandavvi Maam restored natural fullness to my facial symmetry with zero bruising. Highly recommend their professional medical aesthetic hand.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100&h=100",
    name: "Rohit Roy",
    role: "Dermal Fillers & PRP Facials",
  },
  {
    text: "The monthly wellness plan has been life-changing. My energy levels are consistent, my skin has never looked better, and I feel ten years younger.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100&h=100",
    name: "Meera Kapoor",
    role: "Monthly Wellness Plan",
  },
  {
    text: "Executive Focus drip before my board meetings is non-negotiable now. The mental clarity is unreal — I can see why the C-suite clients keep coming back.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100",
    name: "Rajesh Mehta",
    role: "Executive Focus & Haze Buster",
  },
  {
    text: "The Glutathione Radiance Glow drip delivered visible results after just two sessions. My pigmentation has faded dramatically and my skin tone is finally even.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100&h=100",
    name: "Ananya Sharma",
    role: "Glutathione Radiance Glow",
  },
  {
    text: "Their anti-wrinkle Botox treatment was precise and natural-looking. No frozen face — just smooth skin that still moves. Absolutely premium medical artistry.",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=100&h=100",
    name: "Neha Verma",
    role: "Anti-Wrinkle Botox Therapeutics",
  },
  {
    text: "The Immune Shield Supercharge protocol got me through flu season without a single sick day. My white blood cell markers improved noticeably on my next panel.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100&h=100",
    name: "Arjun Singh",
    role: "Immune Shield Supercharge",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export default function Testimonials() {
  return (
    <section
      id="journal"
      className="bg-transparent py-20 px-5 sm:px-10 lg:px-20 relative scroll-mt-14"
    >
      <div className="z-10 mx-auto max-w-6xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-[540px] mx-auto"
        >
          <div className="border border-white/10 bg-white/5 backdrop-blur-sm py-1.5 px-4 rounded-full">
            <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-white/70">
              Testimonials
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight mt-5 text-white text-display text-center">
            What our patients say
          </h2>
          <p className="text-center mt-5 text-xs sm:text-sm text-white/70 leading-relaxed max-w-lg font-semibold">
            Real experiences from guests who transformed their wellness journey with our clinical protocols.
          </p>
        </motion.div>

        <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[740px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn
            testimonials={secondColumn}
            className="hidden md:block"
            duration={19}
          />
          <TestimonialsColumn
            testimonials={thirdColumn}
            className="hidden lg:block"
            duration={17}
          />
        </div>
      </div>
    </section>
  );
}
