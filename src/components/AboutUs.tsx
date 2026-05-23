import { motion } from "motion/react";
import { CheckCircle2, Award, Heart, Shield, Sparkles } from "lucide-react";
import { CLINIC_INFO } from "../data";

export default function AboutUs() {
  const values = [
    {
      title: "Meticulous Women-Owned Care",
      desc: "Directed by detail-oriented clinical leaders whose compassionate style guarantees comfortable, relaxed dental and aesthetics procedures.",
      icon: Heart,
      color: "text-[#002366] bg-[#D4AF37]/15 border border-[#D4AF37]/30"
    },
    {
      title: "Microscope-Guided Precision",
      desc: "Our hospital integrates advanced dental diagnostic magnification systems to target dental health tissues with micro-level detail.",
      icon: Sparkles,
      color: "text-[#002366] bg-[#D4AF37]/15 border border-[#D4AF37]/30"
    },
    {
      title: "Gold-Standard Sterilization",
      desc: "We strictly execute multi-cycle class B autoclave sterilizations backed by biochemical verification assays for total wellness security.",
      icon: Shield,
      color: "text-[#002366] bg-[#D4AF37]/15 border border-[#D4AF37]/30"
    },
    {
      title: "Facial Aesthetic Integration",
      desc: "As index specialists in both dental rehabilitation and cosmetic facial aesthetics, we treat your entire facial symmetry for beautiful, unified results.",
      icon: Award,
      color: "text-[#002366] bg-[#D4AF37]/15 border border-[#D4AF37]/30"
    }
  ];

  return (
    <section id="about" className="py-20 bg-[#f4f6fa] relative">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase bg-[#002366]/10 px-3.5 py-1 border border-[#002366]/15 rounded-full font-mono">
            ESTABLISHED SPECIALISTS IN VADODARA
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-[#002366] mt-4 leading-tight">
            Elevating Dental Care & Facial Aesthetics Into A Fine Art
          </h2>
          <p className="text-slate-500 mt-3 font-light text-sm sm:text-base">
            Where biological precision meets elite cosmetic balance. Under expert women-led governance, 
            we serve Vadodara with premier patient comfort, modern materials, and 100% sterilization standards.
          </p>
        </div>

        {/* Detailed Two-Column Layout */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Rich Text, Quote and Stats */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-2xl font-display font-medium text-[#002366]">
              Welcome to Swastik Dental And Face Hospital
            </h3>
            
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-light">
              Located conveniently on Harni Road in Vadodara, Swastik is a modern multi-specialty 
              hospital fusing clinical expertise with comfort. We understand that visiting a doctor 
              can cause anxiety. That is why our entire facility is custom-designed with micro-vibration drills, 
              quiet treatment chambers, and comfortable, soft-layered dental massage chairs to make your journey completely pleasant.
            </p>

            <blockquote className="border-l-4 border-[#D4AF37] pl-4 py-2 italic text-slate-700 bg-white/70 backdrop-blur border border-white rounded-r-lg text-sm">
              &ldquo;We don&apos;t just fix teeth; we enhance lives. By fusing dental implantology with facial skin rejuvenation, we design smiles that fit who you are inside.&rdquo;
              <span className="block mt-1 text-xs font-bold text-slate-500 not-italic uppercase tracking-wider">— Swastik Clinical Directors</span>
            </blockquote>

            {/* Quick bullets */}
            <div className="grid sm:grid-cols-2 gap-3.5 pt-2">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#002366] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#002366]">Advanced 3D CBCT Scanners</h4>
                  <p className="text-[11px] text-slate-500">Implant mapping with 100% predictability</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#002366] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#002366]">Personalized Treatment Plans</h4>
                  <p className="text-[11px] text-slate-500 font-normal">Customized around your schedule and budgets</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#002366] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#002366]">Women-Owned Clinic</h4>
                  <p className="text-[11px] text-slate-500">Empathetic, meticulous dental consultations</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#002366] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#002366]">100% Laser & Painless Tech</h4>
                  <p className="text-[11px] text-slate-500 font-normal">Gentle dental experiences with no anxiety</p>
                </div>
              </div>
            </div>

            {/* Metrics Counters */}
            <div className="grid grid-cols-3 gap-4 pt-6 text-center border-t border-slate-200">
              <div className="space-y-1">
                <div className="text-2xl sm:text-3xl font-bold text-[#002366]">5.0 ★</div>
                <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest">Google Rating</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl sm:text-3xl font-bold text-[#002366]">232+</div>
                <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest">Perfect Reviews</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl sm:text-3xl font-bold text-[#002366]">100%</div>
                <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest">Clinical Pure Air</div>
              </div>
            </div>

          </div>

          {/* Right Side: Visual Double Gallery Card with Framer motion */}
          <div className="lg:col-span-6 grid sm:grid-cols-12 gap-4 relative">
            <div className="sm:col-span-7 space-y-4">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl overflow-hidden shadow-lg border-2 border-white aspect-square"
              >
                <img 
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600" 
                  alt="Modern Dental Room Swastik Hospital" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <div className="bg-gradient-to-tr from-[#002366] to-[#00143d] p-6 rounded-2xl text-white shadow-xl space-y-1 border border-[#D4AF37]/25">
                <div className="text-[#D4AF37] font-extrabold text-2xl">5.0 ★ Rating</div>
                <p className="text-xs text-slate-300 font-normal">Backed by generations of smiling patients and cosmetic beauty makeovers in Vadodara.</p>
              </div>
            </div>

            <div className="sm:col-span-5 space-y-4 sm:pt-10">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl overflow-hidden shadow-lg border-2 border-white aspect-[3/4]"
              >
                <img 
                  src="https://images.unsplash.com/photo-1579684389782-64d84b5e902a?auto=format&fit=crop&q=80&w=600" 
                  alt="Specialist female doctor consult Swastik Hospital" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              
              <div className="bg-white/80 border border-[#D4AF37]/25 rounded-2xl p-4 text-center backdrop-blur">
                <div className="text-[#002366] text-xs font-bold uppercase tracking-wider">Hygienic Lounge</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Custom private consultation spaces</div>
              </div>
            </div>

            {/* Aesthetic circle elements */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -z-10 w-4/5 h-4/5 bg-gradient-to-tr from-slate-200 to-amber-100/10 rounded-full blur-3xl pointer-events-none" />
          </div>

        </div>

        {/* Modular Grid of Values */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20 pt-10 border-t border-slate-200">
          {values.map((val, idx) => {
            const Icon = val.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white/60 hover:bg-white p-5 rounded-2xl border border-white/80 hover:border-[#D4AF37]/45 transition-all duration-300 shadow-sm hover:shadow-xl backdrop-blur-sm"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${val.color} mb-4`}>
                  <Icon className="w-5 h-5 animate-pulse-subtle" />
                </div>
                <h4 className="text-sm font-bold text-[#002366]">{val.title}</h4>
                <p className="text-slate-500 text-xs mt-2 leading-relaxed font-light">{val.desc}</p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
