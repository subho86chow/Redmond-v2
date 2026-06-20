import { useState, FormEvent } from "react";
import {
  MapPin,
  Calendar,
  Clock,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  Send,
  Compass,
  CheckCircle,
  Sparkles,
  PhoneCall,
  Activity
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import GlassCard from "./GlassCard";

const cardVariants = {
  hidden: { opacity: 0, x: 80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.22, 0.61, 0.36, 1] as const },
  },
};

export default function PreFooter() {
  // Booking Form State
  const [formData, setFormData] = useState({
    fullName: "",
    emailAdd: "",
    mobilePhone: "",
    selectedService: "Myers' Cleanse IV",
    preferredLocation: "Mumbai - Bandra West",
    preferredDate: "",
    notes: "",
  });

  const [bookingConfirmation, setBookingConfirmation] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmitBooking = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.mobilePhone || !formData.preferredDate) {
      setFormError("Please fill in all mandatory fields containing *.");
      return;
    }
    
    setFormError(null);
    // Simulate successful clinical receipt
    const voucherCode = `RM-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingConfirmation(voucherCode);
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      emailAdd: "",
      mobilePhone: "",
      selectedService: "Myers' Cleanse IV",
      preferredLocation: "Mumbai - Bandra West",
      preferredDate: "",
      notes: "",
    });
    setBookingConfirmation(null);
  };

  return (
    <section
      id="reserve-your-slot"
      className="py-20 px-5 sm:px-10 lg:px-20 bg-transparent relative scroll-mt-14"
    >
      <div className="w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Reserve Your Slot (Contact Form) */}
          <motion.div
            className="lg:col-span-5 lg:col-start-2 w-full flex flex-col space-y-6"
            id="reserve-slot-column"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={cardVariants}
          >
            
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-white/70">
                Reserve Your Slot
              </span>
              <h3 className="text-display text-xl sm:text-3xl font-extrabold text-white tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
                Schedule Infusion
              </h3>
              <p className="text-xs text-white/80 leading-relaxed font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
                Complete our rapid intake query. A cellular specialist will call within 12 minutes to screen your health history.
              </p>
            </div>

            {/* Form Placeholder Container block */}
            <GlassCard
              intensity="high"
              glowColor="blush"
              interactive={false}
              className="p-6 relative text-white"
            >
              <AnimatePresence mode="wait">
                {!bookingConfirmation ? (
                  <motion.form
                    key="booking-form"
                    onSubmit={handleSubmitBooking}
                    className="space-y-4 text-left"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {formError && (
                      <div className="p-3 text-xs bg-red-550 border border-primary-red/20 text-primary-red rounded-lg font-medium">
                        {formError}
                      </div>
                    )}
                    <div>
                      <label className="block text-[11px] font-mono uppercase text-white/90 font-bold mb-1">
                        Full Name <span className="text-primary-red">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="e.g. Shreya Sharma"
                        className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-white/20 bg-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-cta-red ring-cta-red/10 transition-all font-sans"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-mono uppercase text-white/90 font-bold mb-1">
                          Phone Number <span className="text-primary-red">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.mobilePhone}
                          onChange={(e) => setFormData({ ...formData, mobilePhone: e.target.value })}
                          placeholder="e.g. +91 98765 43210"
                          className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-white/20 bg-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-cta-red transition-all font-sans"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-mono uppercase text-white/90 font-bold mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={formData.emailAdd}
                          onChange={(e) => setFormData({ ...formData, emailAdd: e.target.value })}
                          placeholder="e.g. name@domain.com"
                          className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-white/20 bg-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-cta-red transition-all font-sans"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-mono uppercase text-white/90 font-bold mb-1">
                          Select Service
                        </label>
                        <select
                          value={formData.selectedService}
                          onChange={(e) => setFormData({ ...formData, selectedService: e.target.value })}
                          className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-white/20 bg-white/10 text-white focus:outline-none focus:border-cta-red transition-all [&>option]:bg-neutral-900 [&>option]:text-white"
                        >
                          <option>Myers' Cleanse IV (The Monk's Elixir)</option>
                          <option>NAD+ Cellular Longevity (Premium)</option>
                          <option>Glutathione Skin Radiance</option>
                          <option>Vitamin Shots Injection</option>
                          <option>Laser Resurfacing Treatment</option>
                          <option>Anti-Wrinkle Botox Suite</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-mono uppercase text-white/90 font-bold mb-1">
                          Clinic Location
                        </label>
                        <select
                          value={formData.preferredLocation}
                          onChange={(e) => setFormData({ ...formData, preferredLocation: e.target.value })}
                          className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-white/20 bg-white/10 text-white focus:outline-none focus:border-cta-red transition-all [&>option]:bg-neutral-900 [&>option]:text-white"
                        >
                          <option>Mumbai - Bandra West</option>
                          <option>Kolkata - Salt Lake Sec V</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono uppercase text-white/90 font-bold mb-1">
                        Select Appointment Date <span className="text-primary-red">*</span>
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-white/20 bg-white/10 text-white focus:outline-none focus:border-cta-red transition-all [color-scheme:dark]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono uppercase text-white/90 font-bold mb-1">
                        Clinician Notes (Allergies or target goals)
                      </label>
                      <textarea
                        rows={2}
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="State any specific health goals or vascular concerns..."
                        className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-white/20 bg-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-cta-red transition-all font-sans resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-white hover:bg-white/90 text-black py-2.5 rounded-full text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 cursor-pointer shadow-lg shadow-white/5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Submit Secure Booking Intake</span>
                    </button>
                    
                    <p className="text-[10px] text-center text-white/70">
                      🔒 HIPPA compliant. We protect client physiological parameters.
                    </p>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-prompt"
                    className="py-12 px-4 flex flex-col items-center justify-center text-center space-y-5"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                    <div>
                      <h4 className="text-display text-lg font-bold text-white">
                        Vascular Intake Successful!
                      </h4>
                      <p className="text-xs text-white/80 mt-2 leading-relaxed">
                        Thank you, <strong className="text-white">{formData.fullName}</strong>. Your clinical request has been registered under medical priority queue.
                      </p>
                    </div>

                    <div className="bg-white/5 px-5 py-4 rounded-xl border border-white/10 max-w-sm w-full divide-y divide-white/10 space-y-1">
                      <div className="flex justify-between items-center text-xs py-1.5">
                        <span className="text-white/70">Security Slip ID:</span>
                        <strong className="font-mono text-primary-red">{bookingConfirmation}</strong>
                      </div>
                      <div className="flex justify-between items-center text-xs py-1.5">
                        <span className="text-white/70">Clinic Choice:</span>
                        <span className="font-semibold text-white text-right">{formData.preferredLocation}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs py-1.5">
                        <span className="text-white/70">Scheduled Date:</span>
                        <span className="font-mono font-semibold text-white">{formData.preferredDate}</span>
                      </div>
                    </div>

                    <p className="text-[11px] text-white/80 max-w-xs leading-normal">
                      A certified Aesthetic Practitioner will dial <strong className="text-white">{formData.mobilePhone}</strong> shortly to align pre-Screen testing requirements.
                    </p>

                    <button
                      onClick={handleReset}
                      className="text-xs text-primary-red font-bold hover:underline cursor-pointer"
                    >
                      Book Another Protocol
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </GlassCard>

          </motion.div>



          {/* RIGHT COLUMN: Our Experience Clinics (Maps) */}
          <motion.div
            className="lg:col-span-4 lg:col-start-8 w-full flex flex-col space-y-6"
            id="clinics-maps-column"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={cardVariants}
          >
            
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-white/70">
                Location Network
              </span>
              <h3 className="text-display text-xl sm:text-3xl font-extrabold text-white tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
                Experience Clinics
              </h3>
              <p className="text-xs text-white/80 leading-relaxed font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
                Step into high-end clinical lounges styled for silence and full vascular refreshment.
              </p>
            </div>

            {/* Contains two stacked rectangular placeholders for maps */}
            <div className="flex flex-col space-y-5" id="stacked-clinics-maps">
              
              {/* Clinique 1: MUMBAI */}
              <GlassCard
                id="mumbai-map-placeholder"
                intensity="medium"
                glowColor="neutral"
                className="p-5 flex flex-col justify-between relative group"
              >
                {/* Visual grid blueprint accent in background to symbolize elegant Map layout */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-15 pointer-events-none group-hover:scale-110 transition-transform">
                  <Compass className="w-full h-full text-white" />
                </div>

                <div className="relative z-10 flex flex-col justify-between h-full space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-black flex-shrink-0">
                      <MapPin className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white tracking-wide">
                        Red Monk Wellness Mumbai
                      </h4>
                      <p className="text-[11px] text-white/80 mt-0.5 font-light leading-relaxed">
                        Bandra Clinic: Hill View Chambers, Off Carter Road, Bandra West, Mumbai - 400050.
                      </p>
                    </div>
                  </div>

                  {/* Google Map Embed */}
                  <div className="w-full h-32 sm:h-40 rounded-xl overflow-hidden border border-white/10 mt-2">
                    <iframe
                      src="https://maps.google.com/maps?q=19.136196,72.830777&z=15&output=embed"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>

                  {/* Micro clinic details */}
                  <div className="flex flex-wrap gap-2 text-[10px] text-white/70 pt-1 border-t border-white/10">
                    <span className="flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1 text-white" />
                      09:00 AM – 09:00 PM
                    </span>
                    <span className="flex items-center">
                      <PhoneCall className="w-3.5 h-3.5 mr-1 text-white" />
                      +91 22 8493 0221
                    </span>
                  </div>

                  {/* Route Trigger */}
                  <a
                    href="https://www.google.com/maps?ll=19.136196,72.830777&z=15&t=m&hl=en&gl=IN&mapclient=embed&cid=2163058537008203287"
                    target="_blank"
                    rel="noreferrer"
                    className="bg-white hover:bg-white/90 text-black px-4 py-2.5 rounded-full text-[11px] font-bold tracking-wide transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center space-x-1 mt-2 cursor-pointer shadow-lg shadow-white/5"
                  >
                    <span>Get Route Directions</span>
                    <Compass className="w-3 h-3 ml-1" />
                  </a>
                </div>
              </GlassCard>

              {/* Clinique 2: KOLKATA */}
              <GlassCard
                id="kolkata-map-placeholder"
                intensity="medium"
                glowColor="neutral"
                className="p-5 flex flex-col justify-between relative group"
              >
                {/* Visual compass icon */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-15 pointer-events-none group-hover:scale-110 transition-transform">
                  <Activity className="w-full h-full text-white" />
                </div>

                <div className="relative z-10 flex flex-col justify-between h-full space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-black flex-shrink-0">
                      <MapPin className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white tracking-wide">
                        Red Monk Wellness Kolkata
                      </h4>
                      <p className="text-[11px] text-white/80 mt-0.5 font-light leading-relaxed">
                        Salt Lake Clinic: Infinity Benchmark, Sector V, Salt Lake City, Kolkata - 700091.
                      </p>
                    </div>
                  </div>

                  {/* Google Map Embed */}
                  <div className="w-full h-32 sm:h-40 rounded-xl overflow-hidden border border-white/10 mt-2">
                    <iframe
                      src="https://maps.google.com/maps?q=22.540922,88.354627&z=15&output=embed"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>

                  {/* Micro clinic details */}
                  <div className="flex flex-wrap gap-2 text-[10px] text-white/70 pt-1 border-t border-white/10">
                    <span className="flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1 text-white" />
                      10:00 AM – 08:30 PM
                    </span>
                    <span className="flex items-center">
                      <PhoneCall className="w-3.5 h-3.5 mr-1 text-white" />
                      +91 33 4902 8114
                    </span>
                  </div>

                  {/* Route Trigger */}
                  <a
                    href="https://www.google.com/maps/place/Redmonk+wellness/@22.540922,88.354627,15z/data=!4m6!3m5!1s0x3a0277db6219589d:0x58c38cf723dfed72!8m2!3d22.5409217!4d88.354627!16s%2Fg%2F11z2d0gs6f?hl=en&entry=ttu&g_ep=EgoyMDI2MDYxNi4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                    rel="noreferrer"
                    className="bg-white hover:bg-white/90 text-black px-4 py-2.5 rounded-full text-[11px] font-bold tracking-wide transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center space-x-1 mt-2 cursor-pointer shadow-lg shadow-white/5"
                  >
                    <span>Get Route Directions</span>
                    <Compass className="w-3 h-3 ml-1" />
                  </a>
                </div>
              </GlassCard>

            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
