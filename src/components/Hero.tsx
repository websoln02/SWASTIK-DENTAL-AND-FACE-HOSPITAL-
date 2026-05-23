import { motion } from "motion/react";
import { Calendar, MessageSquare, ArrowRight, Star, ShieldCheck, Heart, Sparkles } from "lucide-react";
import { CLINIC_INFO } from "../data";

interface HeroProps {
  onBookClick: () => void;
  onExploreClick: () => void;
}

export default function Hero({ onBookClick, onExploreClick }: HeroProps) {
  return (
    <section id="hero" className="relative bg-[#fafafc] overflow-hidden pt-8 pb-16 lg:py-24">
      {/* Absolute Decorative Gradients for Royal Frosted Glass Ambience */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#D4AF37]/15 rounded-full blur-[140px] -mr-32 -mt-32 pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-[#002366]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#002366]/10 rounded-full blur-[130px] -ml-32 -mb-32 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Heading, Copy details, and CTA's */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left select-none">
            
            {/* Top Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-white/75 backdrop-blur-md shadow-sm border border-slate-200/80 px-4 py-1.5 rounded-full"
            >
              <div className="flex text-[#D4AF37]">
                <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
                <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
                <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
                <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
                <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
              </div>
              <span className="text-xs font-bold text-slate-800 tracking-wider font-mono">
                {CLINIC_INFO.rating.toFixed(1)} RATING ({CLINIC_INFO.reviewsCount} REVIEWS)
              </span>
            </motion.div>
 
            {/* Large Luxury Title */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-medium leading-tight tracking-tight text-[#002366]">
                Creating Beautiful <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-[#002366] via-[#0037a3] to-[#D4AF37] bg-clip-text text-transparent italic font-playfair font-semibold">
                  Smiles & Confidence
                </span>
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-slate-600 font-sans max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
                Provide world-class dental treatments and facial aesthetics with modern technology, 
                compassionate care, and personalized treatment plans at Swastik Dental And Face Hospital in Vadodara.
              </p>
            </motion.div>

            {/* Quick trust bullet points */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap justify-center lg:justify-start gap-3.5 text-xs font-semibold text-[#002366]"
            >
              <div className="flex items-center gap-1.5 bg-white/70 backdrop-blur-sm px-3.5 py-2 rounded-xl border border-[#002366]/10 shadow-sm">
                <ShieldCheck className="w-4 h-4 text-[#002366]" />
                <span>Painless Dental Treatment</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/70 backdrop-blur-sm px-3.5 py-2 rounded-xl border border-[#002366]/10 shadow-sm">
                <Sparkles className="w-4 h-4 text-[#D39E2F]" />
                <span>Facial Aesthetics Care</span>
              </div>
              <div className="flex items-center gap-1.5 bg-[#D4AF37]/5 backdrop-blur-sm px-3.5 py-2 rounded-xl border border-[#D4AF37]/20 shadow-sm">
                <Heart className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]/10" />
                <span className="text-slate-800">Women-Owned Practice</span>
              </div>
            </motion.div>

            {/* CTA's */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-4"
            >
              <button
                onClick={onBookClick}
                className="w-full sm:w-auto bg-[#002366] hover:bg-[#00133a] text-white font-bold px-7 py-3.5 rounded-xl transition-all shadow-md hover:shadow-lg active:scale-95 cursor-pointer flex items-center justify-center gap-2 text-sm uppercase tracking-wider border border-[#002366]/20"
              >
                <Calendar className="w-4 h-4 text-[#D4AF37]" />
                <span>Book Appointment</span>
              </button>

              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-bold px-7 py-3.5 rounded-xl transition-all shadow-md hover:shadow-lg active:scale-95 cursor-pointer flex items-center justify-center gap-2 text-sm uppercase tracking-wider"
              >
                <MessageSquare className="w-4 h-4 fill-white text-emerald-600" />
                <span>WhatsApp Consultation</span>
              </a>

              <button
                onClick={onExploreClick}
                className="w-full sm:w-auto bg-white/50 backdrop-blur-sm hover:bg-white/80 text-slate-800 font-bold px-6 py-3.5 rounded-xl border border-slate-200 transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-1.5 text-sm"
              >
                <span>Explore Treatments</span>
                <ArrowRight className="w-4 h-4 text-[#002366]" />
              </button>
            </motion.div>

          </div>

          {/* Right Column: Visual Showcase Block & Float Badging */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative mx-auto max-w-[420px] lg:max-w-none shadow-2xl rounded-3xl overflow-hidden bg-slate-200 border-4 border-white aspect-[4/5]"
            >
              {/* Main Premium Clinic / Dental image */}
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=900"
                alt="Swastik Dental and Face Hospital Luxury Room"
                className="w-full h-full object-cover brightness-95"
                referrerPolicy="no-referrer"
              />
              
              {/* Soft overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />

              {/* Patient satisfaction slider label inside visual */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/75 backdrop-blur-xl p-4 rounded-2xl border border-white/40 shadow-xl flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-bold text-[#D4AF37] tracking-widest uppercase font-mono">LATEST TECHNOLOGY</div>
                  <div className="text-sm font-bold text-slate-900 font-display">Computer Guided Precision dentistry</div>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#002366] flex items-center justify-center text-white">
                  <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                </div>
              </div>
            </motion.div>

            {/* Float Badge 1: 5.0 Rating */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 -left-6 bg-white/75 backdrop-blur-xl shadow-xl rounded-2xl p-3 border border-white/50 flex items-center gap-2.5 z-20"
            >
              <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center">
                <Star className="w-5 h-5 text-[#D4AF37] fill-[#D4AF37]" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-800">5.0 Star Hospital</div>
                <div className="text-[10px] text-slate-500 font-mono">232+ Happy Patients</div>
              </div>
            </motion.div>

            {/* Float Badge 2: Advanced Dentistry */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-6 -right-4 bg-white/75 backdrop-blur-xl shadow-xl rounded-2xl p-3.5 border border-white/50 flex items-center gap-2.5 z-20"
            >
              <div className="w-10 h-10 rounded-xl bg-[#002366]/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#002366]" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-800">Cosmetic Excellence</div>
                <div className="text-[10px] text-slate-500 font-mono">Facial Aesthetic Experts</div>
              </div>
            </motion.div>

            {/* Float Badge 3: Women-Owned Badge */}
            <motion.div
              animate={{ x: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-1/2 -right-10 transform -translate-y-1/2 hidden md:flex bg-gradient-to-r from-[#002366] to-[#00133a] text-white shadow-xl rounded-xl px-3.5 py-2 items-center gap-2 z-20 border border-white/10 backdrop-blur-md"
            >
              <Heart className="w-4 h-4 text-[#D39E2F] fill-[#D39E2F]/10" />
              <div className="text-left">
                <div className="text-[9px] text-[#D4AF37] tracking-wider font-mono">PROUDLY</div>
                <div className="text-[11px] font-bold">Women-Owned Practice</div>
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
