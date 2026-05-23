import { useState, useEffect } from "react";
import { MessageSquare, X, Sparkles } from "lucide-react";
import { CLINIC_INFO } from "../data";

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip after 4 seconds to catch interest gently
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-20 right-6 sm:bottom-6 z-40 flex flex-col items-end select-none">
      
      {/* Tooltip Box */}
      {showTooltip && (
        <div className="bg-white text-slate-950 p-3.5 rounded-2xl shadow-2xl border border-slate-200/80 max-w-[245px] mb-3 relative flex items-start gap-2.5 animate-bounce">
          <div className="bg-emerald-50 w-7 h-7 rounded-lg flex items-center justify-center text-emerald-600 shrink-0 mt-0.5">
            <Sparkles className="w-4 h-4" />
          </div>
          <div className="text-left font-sans">
            <h5 className="text-[11px] font-bold text-slate-900 leading-tight">Patient Assistance Desk</h5>
            <p className="text-[10px] text-slate-500 mt-0.5 leading-snug">Chat with us regarding appointments or treatment costs instantly.</p>
          </div>
          
          <button 
            onClick={() => setShowTooltip(false)}
            className="text-slate-300 hover:text-slate-500 cursor-pointer shrink-0 ml-1"
            aria-label="Close Whatsapp Greeting"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main WhatsApp Float trigger */}
      <a
        href={CLINIC_INFO.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all relative group cursor-pointer border-2 border-white/20"
        title="Chat on WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping -z-10 opacity-30 group-hover:opacity-0" />
        <MessageSquare className="w-6 h-6 fill-white text-emerald-600" />
      </a>

    </div>
  );
}
