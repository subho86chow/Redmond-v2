import { motion } from "motion/react";
import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";
import type { TestimonialItem } from "@/components/ui/testimonials-columns-1";

const testimonials: TestimonialItem[] = [
  {
    text: "The experience was professional, comfortable, and incredibly refreshing. I felt energized almost immediately.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100&h=100",
    name: "Aishwarya S.",
    role: "Wellness Drip",
  },
  {
    text: "The team is knowledgeable, attentive, and genuinely focused on delivering personalized care.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100",
    name: "Vikram M.",
    role: "Wellness Drip",
  },
  {
    text: "One of the most professional wellness experiences I've had. The attention to detail is exceptional.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=100&h=100",
    name: "Dr. Priya C.",
    role: "Wellness Drip",
  },
  {
    text: "The entire experience felt calm, considered, and premium. I'll absolutely be returning for regular wellness sessions.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100&h=100",
    name: "Rohit R.",
    role: "Wellness Drip",
  },
  {
    text: "A beautifully run clinic with a thoughtful team. I left feeling lighter, clearer, and genuinely cared for.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100&h=100",
    name: "Meera K.",
    role: "Wellness Drip",
  },
  {
    text: "From consultation to treatment, everything felt seamless. The space, the staff, and the results were all excellent.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100",
    name: "Rajesh M.",
    role: "Wellness Drip",
  },
  {
    text: "A truly premium experience. I appreciated how everything was explained and how comfortable I felt throughout.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100&h=100",
    name: "Ananya S.",
    role: "Wellness Drip",
  },
  {
    text: "The results speak for themselves, and so does the level of care. I trust the team here completely.",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=100&h=100",
    name: "Neha V.",
    role: "Wellness Drip",
  },
  {
    text: "Calm, professional, and welcoming. The kind of place you actually look forward to visiting.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100&h=100",
    name: "Arjun S.",
    role: "Wellness Drip",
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
      <div className="z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 1, y: 20 }}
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
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mt-5 text-white text-display text-center">
            Real Stories. Real Results.
          </h2>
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
