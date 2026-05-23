import { Phone, Clock, ShieldCheck, Calendar } from "lucide-react";
import { CLINIC_INFO } from "../data";

interface TopContactBarProps {
  onBookClick: () => void;
}

export default function TopContactBar({ onBookClick }: TopContactBarProps) {
  return (
    <div className="bg-[#002366] text-white text-xs border-b border-white/10 relative z-50">
      <div className="max-w-7xl mx-auto px-4 py-2 sm:py-2.5 flex flex-col md:flex-row justify-between items-center gap-2">
        
        {/* Left Side: Highlight & Badges */}
        <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 text-center md:text-left">
          <span className="inline-flex items-center gap-1 text-[11px] font-mono tracking-wider text-[#D4AF37] uppercase bg-white/10 px-2 py-0.5 rounded border border-white/20">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse"></span>
            Advanced Dental & Facial Care in Vadodara
          </span>
          <div className="flex items-center gap-1.5 text-slate-300">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="font-medium text-[11px] sm:text-xs">
              {CLINIC_INFO.highlights[0]} (Women-Owned)
            </span>
          </div>
        </div>

        {/* Right Side: Hours, Phone & Booking */}
        <div className="flex flex-wrap justify-center items-center gap-4 text-slate-300">
          <div className="hidden sm:flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{CLINIC_INFO.timings}</span>
          </div>

          <div className="hidden lg:flex items-center gap-1.5">
            <span className="text-[#D4AF37] font-bold">5.0 ★</span>
            <span className="text-slate-400">({CLINIC_INFO.reviewsCount}+ Reviews)</span>
          </div>

          <div className="flex items-center gap-3">
            <a 
              href={`tel:${CLINIC_INFO.phone}`} 
              className="flex items-center gap-1 text-white hover:text-[#D4AF37] transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37] animate-bounce" />
              <span>{CLINIC_INFO.phone}</span>
            </a>

            <button
              onClick={onBookClick}
              className="bg-[#D4AF37] hover:bg-[#b59124] text-[#002366] font-bold px-3 py-1 rounded shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer flex items-center gap-1 text-[11px] sm:text-xs border border-white/20 active:scale-95 animate-pulse"
            >
              <Calendar className="w-3 h-3" />
              <span>Book Appointment</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
