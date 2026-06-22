import { HoverExpand_001 } from "@/components/ui/skiper-ui/skiper52";
export default function MeetTeam() {
  const images = [
    {
      src: "/image 1.png",
      alt: "Mandavvi Mishra",
      code: "# 01",
      name: "Mandavvi Mishra",
      role: "Co-Founder & Director",
    },
    {
      src: "/image 2.png",
      alt: "Dr. Kanishk Jain",
      code: "# 02",
      name: "Dr. Kanishk Jain",
      role: "Sports Medicine & Recovery Specialist",
    },
    {
      src: "/image 3.png",
      alt: "Dr. Ashim Matthan",
      code: "# 03",
      name: "Dr. Ashim Matthan",
      role: "Functional & Regenerative Medicine Specialist",
    },
    {
      src: "/image 4.png",
      alt: "Deepak Kumar Das",
      code: "# 04",
      name: "Deepak Kumar Das",
      role: "Aesthetic Medicine & Wellness Expert",
    },
  ];


  return (
    <section id="team" className="w-full flex flex-col items-center justify-center py-20 space-y-10 px-5 sm:px-10 lg:px-20">
      <div className="text-center space-y-2 px-4">
        <span className="text-xs font-mono font-bold uppercase tracking-widest text-white/70">
          Our Team
        </span>
        <h3 className="text-display text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
          Meet Our Experts
        </h3>
        <p className="text-xs sm:text-base text-white/80 leading-relaxed font-bold max-w-lg mx-auto">
          A dedicated team of wellness professionals committed to delivering personalized care and exceptional treatment experiences.
        </p>
      </div>
      <HoverExpand_001 images={images} className="" />
    </section>
  );
}
