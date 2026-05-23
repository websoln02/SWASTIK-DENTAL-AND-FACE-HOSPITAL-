import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Award, 
  Cpu, 
  Heart, 
  Sparkles, 
  User, 
  Shield, 
  FolderCheck, 
  Users,
  CheckCircle2,
  X,
  Play
} from "lucide-react";
import { WHY_CHOOSE_US } from "../data";

const resolveWhyIcon = (iconName: string, className = "w-6 h-6 text-blue-900") => {
  switch (iconName) {
    case "Award": return <Award className={className} />;
    case "Cpu": return <Cpu className={className} />;
    case "Heart": return <Heart className={className} />;
    case "Sparkles": return <Sparkles className={className} />;
    case "User": return <User className={className} />;
    case "Shield": return <Shield className={className} />;
    case "FolderCheck": return <FolderCheck className={className} />;
    case "Users": return <Users className={className} />;
    default: return <Sparkles className={className} />;
  }
};

export default function WhyChooseUs() {
  const [activeFeatureIndex, setActiveFeatureIndex] = useState<number | null>(null);

  // Expanded explanations matching clinical details for extra depth when clicked
  const expansions = [
    "Our master panel includes surgeons holding advanced postgraduate degrees in Oral Medicine, Micro-endodontics, and Aesthetic Facial Surgery. They continuously upgrade their techniques to guarantee flawless smiles for every patient.",
    "Our surgical equipment runs at microscopic levels of resolution, minimizing healthy tooth reduction and allowing perfectly matched placement of high-grade porcelain, zirconia, and custom clear aligner trays.",
    "By delivering computerized anesthesia drops instead of traditional high-pressure syringes, combined with mild cooling air lasers, our clinic guarantees absolute relaxation and comfort during dental extractions and root canal treatments.",
    "We provide individual, climate-controlled therapy cabins fitted with digital flat screens for movies, premium orthopedic memory-foam upholstery on dental chairs, and private healing suites for your comfort.",
    "Led by meticulus and detail-oriented female clinical directors who bring extreme patience, precise clinical skills, and an empathetic care approach to children and adults alike.",
    "Our sterilization protocol matches European Class-B guidelines, featuring pressurized steam vacuums, independent spore testing tracking on every single load, and hospital-grade air-purification filters.",
    "No assembly lines. We perform detailed 3D face structure scans to synthesize customized layout designs, taking into high account your unique lifestyle, bite posture, and financial budget requirements.",
    "As the leading family-oriented and premium face clinic on Harni Road with 232+ perfect reviews, families trust us across multiple generations for safe cosmetic dentistry and painless dental procedures."
  ];

  return (
    <section id="why-choose-us" className="py-20 bg-gradient-to-b from-[#001a4d] to-[#000a20] text-white relative overflow-hidden">
      {/* Background Decorative Lighting Layer */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-white/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase bg-white/5 px-3.5 py-1 border border-[#D4AF37]/20 rounded-full font-mono">
            GOLD-STANDARD CLINICAL DIRECTIVES
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-white mt-4 leading-tight">
            Why Discerning Patients Choose Swastik
          </h2>
          <p className="text-slate-300 mt-3 font-light text-sm sm:text-base">
            We transcend the traditional dental setup. Discover the clinical philosophies, luxury hygiene parameters, and specialized technologies that redefine high-end healthcare.
          </p>
        </div>

        {/* Features Grids */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {WHY_CHOOSE_US.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -6, backgroundColor: "rgba(255, 255, 255, 0.08)", borderColor: "rgba(212, 175, 55, 0.4)" }}
              onClick={() => setActiveFeatureIndex(index)}
              className="bg-white/5 border border-white/10 p-6 rounded-2xl transition-all duration-300 shadow-xl cursor-pointer flex flex-col justify-between align-baseline select-none"
            >
              <div className="space-y-4">
                {/* Icon Circle */}
                <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center shrink-0">
                  {resolveWhyIcon(item.iconName, "w-5 h-5 text-[#D4AF37]")}
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-slate-100 font-display sm:text-base">
                    {item.title}
                  </h3>
                  <p className="text-slate-300 text-xs leading-relaxed font-light font-sans line-clamp-3">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Interaction Call text */}
              <div className="pt-4 border-t border-white/10 mt-4 flex items-center justify-between">
                <span className="text-[10px] font-bold text-[#D4AF37] tracking-widest uppercase flex items-center gap-1">
                  <Play className="w-2.5 h-2.5 fill-[#D4AF37] text-[#D4AF37] shrink-0" /> Explore Impact
                </span>
                <span className="text-[10px] font-mono text-slate-500">0{index + 1}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Quick Banner for Sterility Assurance (Glassmorphic) */}
        <div className="mt-16 bg-gradient-to-r from-[#002366]/40 via-[#00143d]/60 to-[#000a20]/80 p-6 sm:p-8 rounded-3xl border border-white/10 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-[10px] font-bold tracking-widest text-[#D4AF37] bg-white/5 border border-[#D4AF37]/20 px-2.5 py-1 rounded-md uppercase font-mono">
              THE SWASTIK STERILITY CHAIN
            </span>
            <h3 className="text-lg sm:text-xl font-bold font-display text-white">Class-B Triple Vacuum Clinical Autoclaves</h3>
            <p className="text-slate-300 text-xs font-light max-w-2xl leading-relaxed">
              We monitor every single instrument cycle under spore vial tests to guarantee absolute elimination of pathogens. Your complete biological health is our absolute operational mandate.
            </p>
          </div>
          <div className="flex gap-4 flex-wrap justify-center shrink-0 text-xs">
            <span className="flex items-center gap-1.5 text-[#D4AF37] font-bold font-mono bg-white/5 px-3 py-1.5 rounded-xl border border-white/10">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" /> COVID-SAFE AIR SCANNERS
            </span>
            <span className="flex items-center gap-1.5 text-[#D4AF37] font-bold font-mono bg-white/5 px-3 py-1.5 rounded-xl border border-white/10">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" /> BIOCHEMICAL TESTING CHIPS
            </span>
          </div>
        </div>

      </div>

      {/* Feature Expansion Popup Modal */}
      <AnimatePresence>
        {activeFeatureIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveFeatureIndex(null)}
              className="fixed inset-0 bg-slate-950"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white/80 backdrop-blur-2xl text-slate-950 rounded-3xl p-6 sm:p-8 relative z-10 w-full max-w-md border border-white/60 shadow-2xl space-y-4"
            >
              <button
                onClick={() => setActiveFeatureIndex(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 p-1.5 rounded-full cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-12 h-12 rounded-xl bg-[#002366]/5 border border-[#002366]/10 flex items-center justify-center">
                {resolveWhyIcon(WHY_CHOOSE_US[activeFeatureIndex].iconName, "w-6 h-6 text-[#002366]")}
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-bold text-[#D4AF37] tracking-widest uppercase font-mono">PREMIUM PILLAR 0{activeFeatureIndex + 1}</span>
                <h3 className="text-lg sm:text-xl font-bold font-display text-[#002366]">
                  {WHY_CHOOSE_US[activeFeatureIndex].title}
                </h3>
              </div>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-light">
                {WHY_CHOOSE_US[activeFeatureIndex].description}
              </p>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/50 text-[12px] text-slate-600 leading-relaxed italic">
                &ldquo;{expansions[activeFeatureIndex]}&rdquo;
              </div>

              <button
                onClick={() => setActiveFeatureIndex(null)}
                className="w-full bg-[#002366] hover:bg-[#00133a] text-white font-bold py-3 rounded-xl transition-all text-xs cursor-pointer active:scale-95 border border-[#002366]/20"
              >
                Got It, Thank You
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
