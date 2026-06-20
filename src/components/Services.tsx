import { Carousel_006 } from "@/components/ui/skiper-ui/skiper54";

export default function Services() {
  const images = [
    { src: "/services.webp", alt: "IV Drips", title: "IV Drips" },
    { src: "/services.webp", alt: "Vitamin Shots", title: "Vitamin Shots" },
    { src: "/services.webp", alt: "Beauty & Glow", title: "Beauty & Glow" },
    { src: "/services.webp", alt: "Wellness Plans", title: "Wellness Plans" },
    { src: "/services.webp", alt: "IV Drips", title: "IV Drips" },
    { src: "/services.webp", alt: "Vitamin Shots", title: "Vitamin Shots" },
    { src: "/services.webp", alt: "Beauty & Glow", title: "Beauty & Glow" },
    { src: "/services.webp", alt: "Wellness Plans", title: "Wellness Plans" },
    { src: "/services.webp", alt: "IV Drips", title: "IV Drips" },
    { src: "/services.webp", alt: "Vitamin Shots", title: "Vitamin Shots" },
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

        {/* Centered Carousel */}
        <div className="flex items-center justify-center w-full">
          <Carousel_006 images={images} className="" loop={true} autoplay={true} />
        </div>
      </div>
    </section>
  );
}
