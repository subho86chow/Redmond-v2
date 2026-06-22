import { ServiceItem, StatItem, IVDrip, BeautyTreatment, TeamMember, Testimonial } from "./types";

export const servicesData: ServiceItem[] = [
  {
    id: "services-1",
    title: "IV Drip Therapy",
    description: "Targeted hydration and nutrient therapies designed to support energy, recovery, immunity, and overall wellness.",
    iconName: "Droplet"
  },
  {
    id: "services-2",
    title: "Vitamin Shots",
    description: "Quick and effective wellness boosters to complement your lifestyle and health goals.",
    iconName: "Syringe"
  },
  {
    id: "services-3",
    title: "Aesthetic Treatments",
    description: "Advanced beauty and anti-aging solutions that help you look refreshed, confident, and naturally radiant.",
    iconName: "Sparkles"
  },
  {
    id: "services-4",
    title: "Wellness Plans",
    description: "Personalized care plans tailored to your goals, designed around your lifestyle and long-term wellbeing.",
    iconName: "HeartPulse"
  }
];

export const statsData: StatItem[] = [
  {
    id: "stat-1",
    value: "1000+",
    label: "Wellness Sessions Delivered"
  },
  {
    id: "stat-2",
    value: "12+",
    label: "Signature Therapies"
  },
  {
    id: "stat-3",
    value: "30+",
    label: "Specialized Treatments"
  },
  {
    id: "stat-4",
    value: "2000+",
    label: "Happy Clients"
  }
];

export const popularDripsData: IVDrip[] = [
  {
    id: "iv-1",
    name: "The Monk's Elixir",
    tag: "Daily Energy & Recovery",
    description: "A balanced blend of essential vitamins and minerals designed to support energy, hydration, and overall wellbeing.",
    price: "₹8,500",
    benefits: ["Sustained Energy", "Daily Hydration", "Wellness Support"]
  },
  {
    id: "iv-2",
    name: "NAD+ Longevity Therapy",
    tag: "Focus • Recovery • Vitality",
    description: "A premium wellness therapy designed to support healthy aging, mental clarity, and cellular wellness.",
    price: "₹18,000",
    benefits: ["Mental Clarity", "Healthy Aging", "Cellular Wellness"]
  },
  {
    id: "iv-3",
    name: "Glutathione Glow",
    tag: "Radiance From Within",
    description: "An antioxidant-rich therapy that supports healthy skin and overall wellness.",
    price: "₹9,500",
    benefits: ["Skin Radiance", "Antioxidant Support", "Wellness Boost"]
  },
  {
    id: "iv-4",
    name: "Executive Focus",
    tag: "Clarity & Performance",
    description: "Designed for busy professionals seeking enhanced focus, productivity, and sustained energy.",
    price: "₹7,200",
    benefits: ["Sharper Focus", "Sustained Energy", "Productivity Support"]
  },
  {
    id: "iv-5",
    name: "Immune Support Therapy",
    tag: "Everyday Wellness",
    description: "A targeted nutrient blend designed to support your body's natural defenses and recovery.",
    price: "₹8,000",
    benefits: ["Immune Support", "Recovery Boost", "Daily Resilience"]
  }
];

export const beautyTreatmentsData: BeautyTreatment[] = [
  {
    id: "beauty-1",
    name: "Laser Skin Resurfacing",
    tagline: "Photothermal cellular activation",
    description: "Precision non-ablative laser technology targeting vascular and pigmented layers to trigger endogenous collagen deposition, reducing micro-scars and refining skin texture.",
    benefits: ["Stimulates Deep Neocollagenesis", "Reduces Hyperpigmentation", "Zero Social Downtime"]
  },
  {
    id: "beauty-2",
    name: "Microneedling with PRP",
    tagline: "Vampire facial rejuvenation",
    description: "Unleash autologous growth factors directly into micro-channels to initiate tissue remodeling, tightening dermis thickness and evening superficial pores dramatically.",
    benefits: ["Harnesses Natural Recovery Factors", "Regulates sebum production", "Tightens fine contours"]
  },
  {
    id: "beauty-3",
    name: "Anti-Wrinkle Botox Therapeutics",
    tagline: "Neuromodulation for smooth radiance",
    description: "Targeted administration of pure botulinum proteins to relax hyperactive sub-dermal fibers, ironing expressive wrinkles while maintaining complete natural mobility.",
    benefits: ["Softens Forehead & Crow's Feet", "FDA-Approved Medical Grade", "Results in 5-7 days"]
  },
  {
    id: "beauty-4",
    name: "Dermal Filler Sculpting",
    tagline: "Hyaluronic acid volume alignment",
    description: "Incorporate cross-linked hyaluronic matrices under cheek, chin, or nasolabial crevices to build structural symmetry and return youthful light refraction.",
    benefits: ["Instant structural volume", "Moisture-retaining matrix", "Natural biological degradation"]
  }
];

export const teamData: TeamMember[] = [
  {
    id: "member-1",
    name: "Mandavvi Mishra",
    role: "Co-Founder & Director",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400",
    bio: "Dedicated to creating a premium wellness experience that blends personalised care with aesthetic excellence."
  },
  {
    id: "member-2",
    name: "Dr. Kanishk Jain",
    role: "Sports Medicine & Recovery Specialist",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400&h=400",
    bio: "Focused on helping every client move better, recover faster, and feel their best through evidence-based care."
  },
  {
    id: "member-3",
    name: "Dr. Ashim Matthan",
    role: "Functional & Regenerative Medicine Specialist",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400&h=400",
    bio: "Brings a thoughtful, whole-person approach to wellness, supporting longevity and vitality at every stage."
  },
  {
    id: "member-4",
    name: "Deepak Kumar Das",
    role: "Aesthetic Medicine & Wellness Expert",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400&h=400",
    bio: "Known for a calm, attentive approach and an eye for natural, refined results in aesthetic care."
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: "review-1",
    patientName: "Aishwarya S.",
    text: "The experience was professional, comfortable, and incredibly refreshing. I felt energized almost immediately.",
    rating: 5,
    treatment: "Wellness Drip",
    date: "May 2026"
  },
  {
    id: "review-2",
    patientName: "Vikram M.",
    text: "The team is knowledgeable, attentive, and genuinely focused on delivering personalized care.",
    rating: 5,
    treatment: "Wellness Drip",
    date: "June 2026"
  },
  {
    id: "review-3",
    patientName: "Dr. Priya C.",
    text: "One of the most professional wellness experiences I've had. The attention to detail is exceptional.",
    rating: 5,
    treatment: "Wellness Drip",
    date: "April 2026"
  }
];

export const heroCarouselImages = [
  "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=1000"
];
