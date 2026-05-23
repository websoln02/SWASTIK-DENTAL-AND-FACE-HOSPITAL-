import React, { useState, useRef } from "react";
import { motion } from "motion/react";
import { Sliders, Sparkles, Star, ChevronLeft, ChevronRight, Activity } from "lucide-react";
import { TRANSFORMATIONS } from "../data";

export default function SmileTransformation() {
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 to 100)
  const isDragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeItem = TRANSFORMATIONS[activeItemIndex];

  // Drag handlers for interactive visual slider
  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const startDragging = () => {
    isDragging.current = true;
  };

  const stopDragging = () => {
    isDragging.current = false;
  };

  return (
    <section 
      id="transformations" 
      className="py-20 bg-white relative select-none"
      onMouseUp={stopDragging}
      onMouseLeave={stopDragging}
    >
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase bg-[#002366]/10 px-3.5 py-1 border border-[#002366]/15 rounded-full font-mono">
            SMILE DESIGN ARTISTRY
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-[#002366] mt-4 leading-tight">
            The Art of Smile Transformations
          </h2>
          <p className="text-slate-500 mt-3 font-light text-sm sm:text-base">
            Explore authentic before/after results accomplished by our expert cosmetic dentists. 
            Drag the slider handle sideways to inspect the meticulous clinical craftsmanship.
          </p>
        </div>

        {/* Dynamic Selector Tabs */}
        <div className="flex justify-center gap-2 mb-10 overflow-x-auto pb-2">
          {TRANSFORMATIONS.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveItemIndex(idx);
                setSliderPosition(50);
              }}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shrink-0 ${
                activeItemIndex === idx
                  ? "bg-[#002366] text-white shadow-md shadow-[#002366]/15"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200/50"
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* Master Box: Split into Slider visual and narrative details */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Before/After Visual Slider */}
          <div className="lg:col-span-7 flex flex-col justify-center items-center">
            
            <div 
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              className="relative w-full max-w-[500px] aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100 cursor-ew-resize select-none"
            >
              {/* After Image (Background layer) */}
              <img
                src={activeItem.afterImg}
                alt="After Transformation"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 right-4 bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded shadow">
                AFTER CARE
              </div>

              {/* Before Image (Top clipped layer) */}
              <div 
                className="absolute inset-y-0 left-0 overflow-hidden pointer-events-none"
                style={{ width: `${sliderPosition}%` }}
              >
                {/* Image has the same sizing block */}
                <img
                  src={activeItem.beforeImg}
                  alt="Before Treatment"
                  className="absolute inset-y-0 left-0 w-[500px] max-w-none h-full object-cover pointer-events-none"
                  style={{ width: containerRef.current?.getBoundingClientRect().width || 500 }}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-4 left-4 bg-slate-900/90 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded shadow">
                  RESTORATION PRIOR
                </div>
              </div>

              {/* Slider Controller Line & Dragger Handle Button */}
              <div 
                className="absolute inset-y-0 z-20 w-1 bg-white cursor-ew-resize shadow-md"
                style={{ left: `${sliderPosition}%` }}
                onMouseDown={(e) => { e.preventDefault(); startDragging(); }}
                onTouchStart={startDragging}
              >
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow-xl border-2 border-[#D4AF37] flex items-center justify-center cursor-ew-resize hover:scale-110 active:scale-95 transition-transform">
                  <Sliders className="w-4 h-4 text-[#002366] rotate-90" />
                </div>
              </div>
            </div>

            {/* Quick Helper caption tool */}
            <p className="text-slate-400 text-[11px] mt-4 font-normal text-center italic">
              *Hold and drag the central gold handle sideways to compare clinical details
            </p>

          </div>

          {/* Right Column: Narrative details & Patient Review Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-[#D4AF37] uppercase font-mono bg-[#002366]/10 border border-[#002366]/15 px-3 py-1 rounded-md">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /> Successful Result {activeItemIndex + 1}
              </span>
              <h3 className="text-2xl font-bold text-[#002366] font-display mt-2">
                {activeItem.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed font-light">
                {activeItem.description}
              </p>
            </div>

            {/* Scientific aspect parameters inside the outcome */}
            <div className="bg-[#f4f6fa] p-5 rounded-2xl border border-slate-200/50 space-y-3">
              <h4 className="text-xs font-bold text-[#002366] uppercase tracking-widest font-mono flex items-center gap-1">
                <Activity className="w-4 h-4 text-[#002366]" /> Restoration Parameters
              </h4>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                   <span className="w-1.5 h-1.5 rounded-full bg-[#002366]"></span>
                  <span>100% bio-compatible prosthetic elements</span>
                </li>
                <li className="flex items-center gap-2">
                   <span className="w-1.5 h-1.5 rounded-full bg-[#002366]"></span>
                  <span>Bespoke color shade-guide alignment</span>
                </li>
                <li className="flex items-center gap-2">
                   <span className="w-1.5 h-1.5 rounded-full bg-[#002366]"></span>
                  <span>Mandibular bite articulation checked</span>
                </li>
              </ul>
            </div>

            {/* Verified Patient Quote card */}
            <div className="bg-gradient-to-tr from-[#fbf8f0] to-white border border-[#D4AF37]/30 rounded-2xl p-5 shadow-md space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5 text-[#D4AF37]">
                  <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
                  <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
                  <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
                  <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
                  <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
                </div>
                <span className="text-[10px] text-[#D4AF37] font-mono font-bold uppercase tracking-wider bg-[#002366]/5 px-2 py-0.5 rounded border border-[#002366]/10">GOLD VERIFIED REVIEW</span>
              </div>
              <p className="text-slate-700 text-xs italic font-light leading-relaxed">
                &ldquo;Their attention to aesthetics is unbelievable. I spent years smiling with covered lips. Swastik fully changed that in just three pain-free therapeutic sessions. Extraordinary work!&rdquo;
              </p>
              <div className="text-xs font-bold text-slate-800">
                — Verified Patient Outcome, Vadodara
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
