import GlassCard from "./GlassCard";

export default function Services() {
  const cards = [
    { src: "/image 1.png", alt: "IV Drips", title: "IV Drips" },
    { src: "/image 2.png", alt: "Vitamin Shots", title: "Vitamin Shots" },
  ];

  return (
    <section
      id="services"
      className="py-20 px-5 sm:px-10 lg:px-20 bg-transparent relative scroll-mt-14"
    >
      <div className="w-full">
        {/* Centered Headline */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2
            id="services-heading"
            className="text-display text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]"
          >
            Our Services
          </h2>
          <p className="text-xs sm:text-base text-white/80 leading-relaxed font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
            Every clinical formulation in our repertoire is selected to maximize intracellular solubility and target active physiological pathways under medical surveillance.
          </p>
        </div>

        {/* 2 cards: side-by-side on desktop/tablet, stacked on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {cards.map((card) => (
            <div key={card.alt} className="relative">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-3xl">
                <img
                  src={card.src}
                  alt={card.alt}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Glass card overlay centered at the bottom of the image */}
              <div className="absolute inset-x-0 bottom-6 flex justify-center px-6 pointer-events-none">
                <GlassCard
                  intensity="medium"
                  glowColor="blush"
                  className="px-6 py-3 w-fit pointer-events-auto"
                >
                  <h3 className="text-white text-base sm:text-lg font-bold tracking-tight whitespace-nowrap">
                    {card.title}
                  </h3>
                </GlassCard>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
