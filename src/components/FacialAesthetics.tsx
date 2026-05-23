import { Sparkles, Heart, Activity, User, Award, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

interface FacialAestheticsProps {
  onBookClick: (servicesTitle?: string) => void;
}

export default function FacialAesthetics({ onBookClick }: FacialAestheticsProps) {
  const cards = [
    {
      title: "Facial Rejuvenation & Muscle Balance",
      desc: "Smooth expression lines and target muscle tension with clinical-tier micro-infusions that restore a relaxed, naturally refreshed look.",
      icon: Sparkles,
      tag: "AGELIFT THERAPY",
      image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=400"
    },
    {
      title: "Skin Aesthetic Procedures",
      desc: "Restore dermal collage structures, hydration density, and spotless glow with personalized medical-grade chemical peels and light therapy.",
      icon: Heart,
      tag: "COLLAGEN RESTORE",
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=400"
    },
    {
      title: "Jawline & Facial Symmetry Consultation",
      desc: "Detailed anatomical imaging to analyze jaw profile, Chin proportions, and muscle volumes for a highly crisp lower mandibular definition.",
      icon: User,
      tag: "MANDIBULAR SYMMETRY",
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=400"
    },
    {
      title: "Comprehensive Smile Enhancement",
      desc: "Seamless integration between your lips, tooth structures, and facial posture to orchestrate natural proportions that enhance your genuine expressions.",
      icon: Award,
      tag: "AESTHETIC DESIGNS",
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=400"
    },
    {
      title: "Confidence Makeover Treatments",
      desc: "Our finest customized combination packages addressing dental restorations, anti-aging therapies, and facial framing under medical supervision.",
      icon: Activity,
      tag: "FULL FACE HARMONY",
      image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=400"
    }
  ];

  return (
    <section id="facial-aesthetic" className="py-20 bg-gradient-to-b from-[#002366] to-[#001a4d] text-white relative overflow-hidden">
      {/* Decorative luxury visual gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D4AF37]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Header content Block */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase bg-white/5 px-3.5 py-1 border border-[#D4AF37]/20 rounded-full font-mono">
            SWASTIK FACIAL AESTHETIC EXPERTISE
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-white mt-4 leading-tight">
            Premium Facial Aesthetics & Restoration
          </h2>
          <p className="text-slate-300 mt-3 font-light text-sm sm:text-base">
            Where advanced maxillofacial anatomy knowledge empowers elegant aesthetic enhancements. 
            Experience medically-safe, natural-looking facial rejuvenations designed to boost your confidence.
          </p>
        </div>

        {/* Bento Grid Configuration */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ y: -8, borderColor: "rgba(212, 175, 55, 0.45)" }}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group h-full"
              >
                
                {/* Accent mini image block */}
                <div className="relative h-44 bg-slate-900 overflow-hidden shrink-0 animate-pulse-subtle">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent pointer-events-none" />
                  <span className="absolute top-3 left-3 bg-[#002366]/90 text-[#D4AF37] text-[9px] font-extrabold tracking-wider px-2.5 py-1 rounded border border-[#D4AF37]/20 uppercase font-mono">
                    {card.tag}
                  </span>
                </div>

                {/* Information content */}
                <div className="p-6 space-y-4 flex flex-col flex-grow justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#D4AF37]" />
                      </div>
                      <h3 className="text-sm font-bold text-slate-100 font-display">
                        {card.title}
                      </h3>
                    </div>
                    <p className="text-slate-300 text-xs leading-relaxed font-light">
                      {card.desc}
                    </p>
                  </div>

                  {/* Immediate Action trigger button */}
                  <div className="pt-4 border-t border-white/10 mt-auto">
                    <button
                      onClick={() => onBookClick(card.title)}
                      className="text-[#D4AF37] hover:text-[#f3df9b] text-xs font-bold flex items-center gap-1 hover:underline cursor-pointer group-hover:translate-x-1 transition-transform"
                    >
                      <span>Inquire This Service</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </motion.div>
            );
          })}

          {/* Quick Informational Guide Promo card */}
          <div className="bg-gradient-to-tr from-[#001a4d] to-[#001030] rounded-2xl p-6 border border-[#D4AF37]/20 shadow-xl flex flex-col justify-between h-full min-h-[300px]">
            <div className="space-y-4">
              <span className="text-[10px] font-extrabold text-[#D4AF37] tracking-widest uppercase font-mono">CLINICAL PHILOSOPHY</span>
              <h3 className="text-lg font-bold font-display leading-tight text-white">Anatomical Safety & Subtle Grace</h3>
              <p className="text-slate-300 text-xs leading-relaxed font-light font-sans">
                Our surgical experts possess specialized knowledge in facial muscles, tissue density, and skeletal biology. 
                We prioritize anatomical safety to ensure your results look elegant, balanced, and beautifully natural.
              </p>
            </div>
            
            <button
              onClick={() => onBookClick("Facial Aesthetics Consultation")}
              className="mt-6 w-full bg-[#D4AF37] hover:bg-[#b59124] text-[#002366] font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-wider transition-all duration-300 active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
            >
              <span>Schedule Aesthetic Scan</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
