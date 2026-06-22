import { Heart, Instagram, Facebook, Linkedin, Youtube } from "lucide-react";
import GlassCard from "./GlassCard";

export default function Footer() {
  const footerLinksData = [
    {
      title: "Menu",
      links: [
        { name: "Home", href: "#home" },
        { name: "Services", href: "#services" },
        { name: "Wellness Drips", href: "#iv-menu" },
        { name: "Aesthetic Treatments", href: "#beauty-treatments" }
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About", href: "#about" },
        { name: "Our Team", href: "#team" },
        { name: "Testimonials", href: "#journal" },
        { name: "Contact", href: "#reserve-your-slot" }
      ]
    },
    {
      title: "Legals",
      links: [
        { name: "Privacy Policy", href: "#" },
        { name: "Terms of Use", href: "#" },
        { name: "Safety Standards", href: "#" }
      ]
    }
  ];

  return (
    <footer id="main-clinic-footer" className="relative bg-black/10 backdrop-blur-xl text-white/60 border-t border-white/10 font-sans mt-auto rounded-t-3xl">

      <div className="w-full px-5 sm:px-10 lg:px-20 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">

          {/* Logo & Manifesto block */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center space-x-2.5">
              <img
                src="/logo.png"
                alt="Red Monk Wellness"
                className="h-10 w-auto"
              />
            </div>
            <p className="text-xs text-white/50 max-w-sm leading-relaxed">
              Where science, wellness, and beauty come together.
            </p>
            <p className="text-xs text-white/50 max-w-sm leading-relaxed">
              Personalized IV therapies and aesthetic treatments designed to help you feel your best—inside and out.
            </p>
            <p className="text-xs font-display tracking-widest text-white/70 uppercase pt-2">
              SADA SUNDAR RAHO
            </p>
          </div>

          {/* Directory Links columns */}
          <div className="md:col-span-5 grid grid-cols-3 gap-4 sm:gap-8 text-left">
            {footerLinksData.map((col, idx) => (
              <div key={idx} className="space-y-4">
                <h4 className="text-[10px] font-mono tracking-widest uppercase text-white font-extrabold border-b border-white/10 pb-1.5">
                  {col.title}
                </h4>
                <ul className="space-y-2.5 text-xs">
                  {col.links.map((link, lIdx) => (
                    <li key={lIdx}>
                      <a
                        href={link.href}
                        className="hover:text-primary-red text-white/50 transition-colors pointer-events-auto"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right column: Social Platforms */}
          <div className="md:col-span-3 flex flex-col space-y-4">

            <GlassCard
              intensity="medium"
              glowColor="none"
              interactive={false}
              className="p-5 flex flex-col space-y-4 justify-center items-center"
            >
              <div className="flex flex-wrap items-center justify-center gap-3">
                {[
                  { icon: Instagram, href: "https://instagram.com", name: "Instagram" },
                  { icon: Facebook, href: "https://facebook.com", name: "Facebook" },
                  { icon: Linkedin, href: "https://linkedin.com", name: "LinkedIn" },
                  { icon: Youtube, href: "https://youtube.com", name: "YouTube" }
                ].map((item, idx) => (
                  <a
                    key={idx}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="w-11 h-11 rounded-full bg-light-blush/10 hover:bg-white text-warm-muted hover:text-primary-red flex items-center justify-center border border-white/10 hover:border-cta-red/30 shadow-sm transition-all duration-300 hover:scale-110 cursor-pointer hover:shadow-md hover:shadow-deep-red/10 group"
                  >
                    <item.icon className="w-4 h-4 text-white group-hover:stroke-primary-red group-hover:scale-105 transition-transform" />
                  </a>
                ))}
              </div>

              <div className="w-full text-center space-y-2.5 pt-3">

                <div className="bg-white/5 rounded-xl p-3.5 text-center border border-white/10">
                  <span className="text-[13px] font-bold text-white block leading-tight">
                    Join our Wellness Circle
                  </span>
                  <p className="text-[9px] text-white/80 leading-snug mt-1">
                    Be the first to hear about new therapies, events, and members-only offers.
                  </p>

                  <form onSubmit={(e) => { e.preventDefault(); alert("Thank you for joining our Wellness Circle."); }} className="mt-2.5 flex space-x-1.5">
                    <input
                      type="email"
                      required
                      placeholder="Email address"
                      className="bg-white/10 border border-white/20 text-[10px] px-2 py-1.5 rounded-lg focus:outline-none w-full text-white placeholder:text-white/40"
                    />
                    <button type="submit" className="bg-white hover:bg-white/90 text-black px-3.5 py-1.5 rounded-full text-[10px] font-bold tracking-wide transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer shadow-lg shadow-white/5 whitespace-nowrap">
                      Join
                    </button>
                  </form>
                </div>
              </div>
            </GlassCard>

          </div>

        </div>

        {/* Divider and copyright details */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row sm:justify-between sm:items-center text-[10px] text-white/30 space-y-4 sm:space-y-0 text-left">
          <div className="space-y-1 max-w-2xl">
            <p>
              © {new Date().getFullYear()} Red Monk Wellness. All rights reserved.
            </p>
          </div>
          <div className="flex items-center space-x-1 sm:self-end">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-primary-red fill-current animate-pulse" />
            <span>for your wellbeing.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
