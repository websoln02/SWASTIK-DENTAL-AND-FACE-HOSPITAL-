import { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight, Check } from "lucide-react";
import { REVIEWS, CLINIC_INFO } from "../data";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const currentReview = REVIEWS[activeIndex];

  return (
    <section id="testimonials" className="py-20 bg-[#f4f6fa] relative select-none">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/40 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Header Block */}
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-16">
          
          <div className="lg:col-span-8 text-center lg:text-left">
            <span className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase bg-[#002366]/10 px-3.5 py-1 border border-[#002366]/15 rounded-full font-mono">
              PATIENT SATISFACTION VERIFICATION
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-medium text-[#002366] mt-4 leading-tight">
              Genuine Smile Transformation Success Stories
            </h2>
            <p className="text-slate-500 mt-3 font-light text-sm sm:text-base max-w-2xl">
              Discover why families in Vadodara trust Swastik Dental And Face Hospital. We maintain an exceptional 
              5.0 ★ Google Rating backed by 232+ happy patient testimonies.
            </p>
          </div>

          {/* Large Google Rating verification card */}
          <div className="lg:col-span-4 bg-white/70 backdrop-blur-md p-6 rounded-2xl border border-white/60 shadow-xl text-center flex flex-col justify-center items-center">
            <div className="text-5xl font-extrabold text-[#002366]">5.0 ★</div>
            <div className="flex gap-0.5 text-[#D4AF37] my-2">
              <Star className="w-4 h-4 fill-[#D4AF37]" />
              <Star className="w-4 h-4 fill-[#D4AF37]" />
              <Star className="w-4 h-4 fill-[#D4AF37]" />
              <Star className="w-4 h-4 fill-[#D4AF37]" />
              <Star className="w-4 h-4 fill-[#D4AF37]" />
            </div>
            <div className="text-xs font-bold text-slate-800 uppercase tracking-widest font-mono">GOOGLE VERIFIED REVIEWS</div>
            <p className="text-[11px] text-slate-500 mt-1 font-normal">Based on 232+ certified user interactions</p>
          </div>

        </div>

        {/* Testimonial Active Display Block */}
        <div className="max-w-4xl mx-auto">
          
          <div className="relative bg-white/80 backdrop-blur-xl border border-white/60 rounded-3xl p-6 sm:p-12 shadow-2xl">
            
            {/* Elegant Quote marks decoration */}
            <Quote className="absolute top-6 left-6 sm:top-10 sm:left-10 w-16 h-16 text-[#D4AF37]/15 fill-[#D4AF37]/5 rotate-180" />

            {/* Testimonial Core text block */}
            <div className="space-y-6 relative z-10 text-center sm:text-left">
              
              {/* Rating stars */}
              <div className="flex justify-center sm:justify-start gap-1">
                {Array.from({ length: currentReview.rating }).map((_, rI) => (
                  <Star key={rI} className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37] shrink-0" />
                ))}
              </div>

              {/* Review Statement content */}
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic font-light">
                &ldquo;{currentReview.comment}&rdquo;
              </p>

              {/* Patient Bio details */}
              <div className="pt-6 border-t border-slate-200/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                
                <div className="flex items-center gap-3">
                  {/* Large Avatar Block letter */}
                  <div className="w-12 h-12 rounded-full bg-[#002366] flex items-center justify-center text-white font-bold shadow-md">
                    {currentReview.avatarLetter}
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-bold text-slate-900">{currentReview.name}</div>
                    <div className="text-[11px] text-slate-500 font-medium">{currentReview.location}</div>
                  </div>
                </div>

                <div className="flex flex-col sm:items-end text-center sm:text-right">
                  <span className="text-[10px] font-bold text-[#D4AF37] tracking-wider bg-[#002366]/10 border border-[#002366]/15 px-2.5 py-0.5 rounded uppercase font-mono mb-1">
                    {currentReview.treatmentName}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">{currentReview.date} · Verified Visit</span>
                </div>

              </div>

            </div>

          </div>

          {/* Stepper Carousel Controls */}
          <div className="flex justify-between items-center mt-8">
            <div className="flex gap-1.5">
              {REVIEWS.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={() => setActiveIndex(dotIdx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                    activeIndex === dotIdx 
                      ? "bg-[#002366] w-6" 
                      : "bg-slate-300 hover:bg-slate-400"
                  }`}
                  aria-label={`Go to slide ${dotIdx + 1}`}
                />
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 flex items-center justify-center shadow hover:shadow-md active:scale-95 cursor-pointer transition-all"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-xl bg-[#002366] hover:bg-[#00133a] text-white flex items-center justify-center shadow hover:shadow-md active:scale-95 cursor-pointer transition-all"
                aria-label="Next review"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

        {/* Brand Highlights Section beneath testimonials */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-20 pt-12 border-t border-slate-200">
          <div className="flex gap-3.5 p-4 rounded-xl hover:bg-white/40 transition-colors">
            <div className="w-8 h-8 rounded-full bg-[#002366]/10 flex items-center justify-center text-[#002366] shrink-0 mt-0.5 border border-[#D4AF37]/20">
              <Check className="w-4 h-4 text-[#D4AF37]" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#002366] uppercase tracking-wider font-mono">100% Patient Advocacy</h4>
              <p className="text-[11px] text-slate-500 leading-normal mt-1 font-sans">Our customer surveys indicate that every single respondent will vouch for our hospital to their close circles.</p>
            </div>
          </div>
          <div className="flex gap-3.5 p-4 rounded-xl hover:bg-white/40 transition-colors">
            <div className="w-8 h-8 rounded-full bg-[#002366]/10 flex items-center justify-center text-[#002366] shrink-0 mt-0.5 border border-[#D4AF37]/20">
              <Check className="w-4 h-4 text-[#D4AF37]" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#002366] uppercase tracking-wider font-mono">Clear Integrity Pricing</h4>
              <p className="text-[11px] text-slate-500 leading-normal mt-1 font-sans">No surprise fees or extra hidden costs. We present exhaustive visual catalogs and itemized estimations beforehand.</p>
            </div>
          </div>
          <div className="flex gap-3.5 p-4 rounded-xl hover:bg-white/40 transition-colors">
            <div className="w-8 h-8 rounded-full bg-[#002366]/10 flex items-center justify-center text-[#002366] shrink-0 mt-0.5 border border-[#D4AF37]/20">
              <Check className="w-4 h-4 text-[#D4AF37]" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#002366] uppercase tracking-wider font-mono">Elite Specialist Care</h4>
              <p className="text-[11px] text-slate-500 leading-normal mt-1 font-sans">Our doctors possess advanced certifications in dental implants, laser treatments, and facial aesthetic procedures.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
