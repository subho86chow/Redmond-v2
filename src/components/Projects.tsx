import { Feature } from "@/components/ui/feature-with-image";

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-transparent relative scroll-mt-14"
    >
      <div className="w-full">
        {/* Centered Headline */}
        <div className="text-center max-w-3xl mx-auto pt-20 pb-8 px-5 sm:px-10 lg:px-20 space-y-4">
          <h2
            className="text-display text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]"
          >
            Featured Work
          </h2>
          <p className="text-xs sm:text-base text-white/80 leading-relaxed font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
            A curated showcase of clinical transformations and signature protocols that define our approach to cellular wellness.
          </p>
        </div>

        <Feature />
      </div>
    </section>
  );
}
