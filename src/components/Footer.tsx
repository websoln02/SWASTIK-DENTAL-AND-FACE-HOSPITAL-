import { ShieldCheck, Mail, Phone, MapPin, Sparkles, MessageSquare } from "lucide-react";
import { CLINIC_INFO, TREATMENTS } from "../data";

interface FooterProps {
  onBookClick: () => void;
}

export default function Footer({ onBookClick }: FooterProps) {
  
  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 76;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-900 select-none">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Main Columns layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-slate-900">
          
          {/* Column 1: Clinic details */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-left">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#002366] via-[#00143d] to-[#D4AF37] p-0.5 shadow-inner flex items-center justify-center font-extrabold text-white text-base">
                S
              </div>
              <div>
                <div className="text-xs font-bold tracking-tight text-white flex items-center gap-1 uppercase">
                  SWASTIK Clinicals
                </div>
                <div className="text-[10px] font-medium tracking-wide text-slate-400 uppercase -mt-0.5">
                  Dental & Face Hospital
                </div>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed font-light">
              Premium luxury multi-specialty dental care and cosmetic facial aesthetic treatments in Vadodara, Gujarat. 
              We curate beautiful, confident smiles.
            </p>

            <div className="flex items-center gap-1.5 text-xs text-[#D4AF37]">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span className="font-semibold tracking-wide">
                {CLINIC_INFO.highlights[0]} (Women-Owned)
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button onClick={() => handleScrollToSection("hero")} className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer py-1">Home</button>
              <button onClick={() => handleScrollToSection("about")} className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer py-1">About Us</button>
              <button onClick={() => handleScrollToSection("treatments")} className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer py-1">Treatments</button>
              <button onClick={() => handleScrollToSection("why-choose-us")} className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer py-1">Philosophy</button>
              <button onClick={() => handleScrollToSection("transformations")} className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer py-1">Smile Designs</button>
              <button onClick={() => handleScrollToSection("gallery")} className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer py-1">Gallery</button>
              <button onClick={() => handleScrollToSection("faq")} className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer py-1">FAQs</button>
              <button onClick={() => handleScrollToSection("contact")} className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer py-1">Contact</button>
            </div>
          </div>

          {/* Column 3: Treatment Categories */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono">Specialties</h4>
            <div className="space-y-2 text-xs">
              <button onClick={() => handleScrollToSection("treatments")} className="block text-left hover:text-[#D4AF37] transition-colors cursor-pointer">Dental Implants</button>
              <button onClick={() => handleScrollToSection("treatments")} className="block text-left hover:text-[#D4AF37] transition-colors cursor-pointer">Microscope Root Canal</button>
              <button onClick={() => handleScrollToSection("treatments")} className="block text-left hover:text-[#D4AF37] transition-colors cursor-pointer">Smile Designing (Veneers)</button>
              <button onClick={() => handleScrollToSection("facial-aesthetic")} className="block text-left hover:text-[#D4AF37] transition-colors cursor-pointer">Facial Rejuvenation & Botox</button>
              <button onClick={() => handleScrollToSection("facial-aesthetic")} className="block text-left hover:text-[#D4AF37] transition-colors cursor-pointer">Skin Peel Aesthetics</button>
              <button onClick={() => handleScrollToSection("treatments")} className="block text-left hover:text-[#D4AF37] transition-colors cursor-pointer">Clear Invisible Aligners</button>
            </div>
          </div>

          {/* Column 4: Location details */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono">Location Desk</h4>
            <div className="space-y-3 text-xs">
              <div className="flex gap-2.5 items-start">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <p className="text-slate-400 text-[11px] leading-tight font-sans">
                  {CLINIC_INFO.address}
                </p>
              </div>

              <div className="flex gap-2.5 items-center">
                <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                <a href={`tel:${CLINIC_INFO.phone}`} className="hover:underline">{CLINIC_INFO.phone}</a>
              </div>

              <div className="flex gap-2.5 items-center">
                <Mail className="w-4 h-4 text-blue-500 shrink-0" />
                <a href={`mailto:${CLINIC_INFO.email}`} className="hover:underline text-[11px]">{CLINIC_INFO.email}</a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright notice & quick triggers */}
        <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 text-center sm:text-left">
          <div className="space-y-1">
            <p className="text-[11px] font-normal font-sans">
              &copy; {new Date().getFullYear()} Swastik Dental And Face Hospital. All Rights Reserved.
            </p>
            <p className="text-[10px] text-slate-600 font-light font-sans">
              Designed with clinical excellence and luxury healthcare aesthetics. Vadodara, Gujarat.
            </p>
          </div>

          {/* Immediate Action buttons */}
          <div className="flex gap-3 text-[11px]">
            <a 
              href="https://maps.google.com/?q=Swastik+Dental+%26+Face+Clinic+Karelibagh+Vadodara"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#D4AF37] hover:underline transition-colors"
            >
              Google Maps Location
            </a>
            <span>·</span>
            <a 
              href={CLINIC_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#D4AF37] hover:underline transition-colors"
            >
              WhatsApp Support
            </a>
            <span>·</span>
            <button
              onClick={onBookClick}
              className="hover:text-[#D4AF37] hover:underline transition-colors cursor-pointer"
            >
              Priority Booking
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
