import { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle, MessageSquare, Phone } from "lucide-react";
import { FAQS, CLINIC_INFO } from "../data";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // Default open first FAQ

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-white relative select-none">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-[#be903c] uppercase bg-amber-500/10 px-3.5 py-1 border border-amber-500/20 rounded-full font-mono">
            PATIENT INFORMATION DESK
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-slate-900 mt-4 leading-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 mt-3 font-light text-sm sm:text-base">
            Find answers to common questions about dental implants, painless procedures, 
            cosmetic smile enhancements, and appointments at Swastik.
          </p>
        </div>

        {/* Accordion List wrapper */}
        <div className="grid lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          
          {/* FAQs list (Col span 8) */}
          <div className="lg:col-span-8 space-y-4">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={faq.id}
                  className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
                    isOpen 
                      ? "bg-gradient-to-tr from-sky-50/20 to-white border-[#be903c]/40 shadow-md" 
                      : "bg-white border-slate-200/60 hover:bg-slate-50/60"
                  }`}
                >
                  {/* Trigger Header */}
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full text-left p-5 flex justify-between items-center gap-4 cursor-pointer focus:outline-none"
                  >
                    <div className="flex items-start gap-3">
                      <HelpCircle className={`w-5 h-5 mt-0.5 shrink-0 transition-colors ${isOpen ? "text-[#be903c]" : "text-slate-400"}`} />
                      <span className="text-xs sm:text-sm font-bold text-slate-800 leading-snug">
                        {faq.question}
                      </span>
                    </div>
                    <div>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#be903c] shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                    </div>
                  </button>

                  {/* Body Text (Open animation) */}
                  {isOpen && (
                    <div className="px-5 pb-5 pl-11 border-t border-slate-100 flex flex-col pt-4">
                      <p className="text-slate-600 text-[12px] sm:text-xs leading-relaxed font-light">
                        {faq.answer}
                      </p>
                      <span className="text-[9px] font-bold text-slate-400 mt-3 font-mono uppercase">
                        TAG: {faq.category} · Swastik Hospital
                      </span>
                    </div>
                  )}

                </div>
              );
            })}
          </div>

          {/* Quick Contact Promo Sidebar (Col span 4) */}
          <div className="lg:col-span-4 bg-slate-50 border border-slate-200/60 p-6 rounded-3xl space-y-6">
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-900 font-display">Still have questions?</h3>
              <p className="text-slate-500 text-xs font-light leading-relaxed">
                If your physical conditions or cosmetic dental queries are not detailed above, reach our patient onboarding desk immediately.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="flex items-center justify-center gap-2 bg-blue-900 hover:bg-slate-950 text-white font-bold py-3.5 px-4 rounded-xl text-xs transition-colors cursor-pointer w-full text-center shadow-md active:scale-95"
              >
                <Phone className="w-4 h-4" />
                <span>Call +91 91068 55351</span>
              </a>

              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-4 rounded-xl text-xs transition-colors cursor-pointer w-full text-center shadow active:scale-95"
              >
                <MessageSquare className="w-4 h-4 fill-white text-emerald-600" />
                <span>Message on WhatsApp</span>
              </a>
            </div>

            <p className="text-slate-400 text-[10px] text-center font-normal">
              Availability slots: Mon-Sat 9 AM - 8:30 PM IST.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
