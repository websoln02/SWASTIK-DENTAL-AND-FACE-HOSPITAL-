import { Phone, Calendar, MessageSquare } from "lucide-react";
import { CLINIC_INFO } from "../data";

interface BottomMobileBarProps {
  onBookClick: () => void;
}

export default function BottomMobileBar({ onBookClick }: BottomMobileBarProps) {
  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-200/80 shadow-2xl z-40 md:hidden select-none">
      <div className="grid grid-cols-3 divide-x divide-slate-100">
        
        {/* Call Trigger */}
        <a
          href={`tel:${CLINIC_INFO.phone}`}
          className="flex flex-col items-center justify-center py-2.5 text-center text-slate-700 hover:text-blue-900 active:bg-slate-50 transition-colors"
        >
          <Phone className="w-5 h-5 text-blue-900" />
          <span className="text-[10px] font-bold uppercase tracking-wider mt-1">Call Now</span>
        </a>

        {/* Priority Calendar trigger */}
        <button
          onClick={onBookClick}
          className="flex flex-col items-center justify-center py-2.5 text-center bg-blue-900 text-white hover:bg-slate-950 active:bg-slate-950 transition-all cursor-pointer"
        >
          <Calendar className="w-5 h-5 text-amber-400" />
          <span className="text-[10px] font-bold uppercase tracking-wider mt-1 text-white">Book Slot</span>
        </button>

        {/* Whatsapp Quick Messenger */}
        <a
          href={CLINIC_INFO.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center py-2.5 text-center text-slate-700 hover:text-emerald-600 active:bg-slate-50 transition-colors"
        >
          <MessageSquare className="w-5 h-5 text-emerald-600 fill-emerald-50" />
          <span className="text-[10px] font-bold uppercase tracking-wider mt-1">WhatsApp</span>
        </a>

      </div>
    </div>
  );
}
