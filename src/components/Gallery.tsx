import { useState } from "react";
import { GALLERY } from "../data";
import { Search, X, ChevronLeft, ChevronRight, Eye, Sparkles } from "lucide-react";

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | "interior" | "treatment" | "equipment" | "staff">("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = GALLERY.filter((item) => {
    return selectedCategory === "all" || item.category === selectedCategory;
  });

  const categoryTabs = [
    { id: "all", label: "Full Campus" },
    { id: "interior", label: "Lobby & Interiors" },
    { id: "treatment", label: "Treatment Chambers" },
    { id: "equipment", label: "Microscopes & Tech" },
    { id: "staff", label: "Co-consults & Staff" }
  ];

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
  };

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
  };

  return (
    <section id="gallery" className="py-20 bg-slate-50 relative select-none">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-widest text-[#be903c] uppercase bg-amber-500/10 px-3.5 py-1 border border-amber-500/20 rounded-full font-mono">
            VIRTUAL CAMPUS PREVIEW
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-slate-900 mt-4 leading-tight">
            Inside Vadodara&apos;s Finest Clinical Facility
          </h2>
          <p className="text-slate-500 mt-3 font-light text-sm sm:text-base">
            Take an interactive visual tour of Swastik Dental And Face Hospital. 
            We maintain pristine, spotless medical lounges and world-class dental tools.
          </p>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 overflow-x-auto pb-2">
          {categoryTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shrink-0 ${
                selectedCategory === tab.id
                  ? "bg-blue-900 text-white shadow-md"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grid Images */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(index)}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200/50 group cursor-pointer transition-all duration-300"
            >
              {/* Visual wrapper */}
              <div className="relative aspect-video overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />

                {/* Soft overlay on hover */}
                <div className="absolute inset-0 bg-blue-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/90 p-3 rounded-full text-blue-900 shadow transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <Eye className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Card Title annotation */}
              <div className="p-4 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 font-display">{item.title}</h4>
                  <span className="text-[9px] font-bold text-amber-600 uppercase tracking-widest font-mono mt-1 block">
                    {item.category === "interior" ? "LOUNGE SPACE" : item.category === "equipment" ? "SURGICAL TECHNOLOGY" : item.category === "treatment" ? "TREATMENT ROOM" : "STAFF CARE"}
                  </span>
                </div>
                <div className="w-6 h-6 rounded bg-slate-100 text-slate-400 font-mono text-[9px] flex items-center justify-center">
                  0{index + 1}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal Carousel */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 flex flex-col justify-center items-center p-4">
          
          {/* Backdrop screen */}
          <div 
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 bg-slate-950/95"
          />

          {/* Close button top right */}
          <button
            onClick={() => setLightboxIndex(null)}
            className="fixed top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full cursor-pointer z-50"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Centered Image display */}
          <div className="relative max-w-3xl w-full aspect-video z-10 rounded-2xl overflow-hidden border border-white/10 group shadow-2xl">
            <img
              src={filteredItems[lightboxIndex].image}
              alt={filteredItems[lightboxIndex].title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Label caption underneath image */}
          <div className="relative text-center mt-4 text-white z-10 space-y-1">
            <h3 className="text-sm font-bold font-display">{filteredItems[lightboxIndex].title}</h3>
            <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase font-mono">
              Category: {filteredItems[lightboxIndex].category} · Swastik Vadodara
            </p>
          </div>

          {/* Carousel Arrows */}
          <div className="fixed inset-x-4 top-1/2 transform -translate-y-1/2 flex justify-between pointer-events-none z-20">
            <button
              onClick={handlePrev}
              className="pointer-events-auto bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur cursor-pointer active:scale-95 transition-all"
              aria-label="Previous gallery image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={handleNext}
              className="pointer-events-auto bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur cursor-pointer active:scale-95 transition-all"
              aria-label="Next gallery image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

        </div>
      )}

    </section>
  );
}
