import { HoverExpand_001 } from "@/components/ui/skiper-ui/skiper52";
export default function MeetTeam() {
  const images = [
    {
      src: "/image 1.png",
      alt: "Mandavvi Maam",
      code: "# 01",
      name: "Mandavvi Maam",
      role: "Founder & Director of Clinical Aesthetics",
    },
    {
      src: "/image 2.png",
      alt: "Kanishk Jain",
      code: "# 02",
      name: "Kanishk Jain",
      role: "Co-Founder & Chief Operations Architect",
    },
    {
      src: "/image 3.png",
      alt: "Dr. Ashim",
      code: "# 03",
      name: "Dr. Ashim",
      role: "Chief Medical Officer (MD, FAGE)",
    },
    {
      src: "/image 4.png",
      alt: "Deepak Das",
      code: "# 04",
      name: "Deepak Das",
      role: "Lead Aesthetic & Infusion Nurse Practitioner",
    },
  ];


  return (
    <section id="team" className="w-full flex flex-col items-center justify-center py-20 space-y-10 px-5 sm:px-10 lg:px-20">
      <div className="text-center space-y-2 px-4">
        <span className="text-xs font-mono font-bold uppercase tracking-widest text-white/70">
          Our Team
        </span>
        <h3 className="text-display text-xl sm:text-3xl font-extrabold text-white tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
          Meet the Specialists
        </h3>
        <p className="text-xs text-white/80 leading-relaxed font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)] max-w-lg mx-auto">
          Board-certified clinicians and infusion specialists dedicated to your cellular restoration.
        </p>
      </div>
      <HoverExpand_001 images={images} className="" />
    </section>
  );
}
