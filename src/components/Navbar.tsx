import { useState, useEffect } from "react";
import { Menu, X, Phone, Calendar, Sparkles } from "lucide-react";
import { CLINIC_INFO } from "../data";

interface NavbarProps {
  onBookClick: () => void;
  activeSection: string;
}

export default function Navbar({ onBookClick, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "treatments", label: "Treatments" },
    { id: "facial-aesthetic", label: "Facial Care" },
    { id: "why-choose-us", label: "Why Choose Us" },
    { id: "transformations", label: "Smile Transformations" },
    { id: "gallery", label: "Gallery" },
    { id: "faq", label: "FAQs" },
    { id: "contact", label: "Contact" },
  ];

  const handleScrollTo = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      // Offset for sticky navbar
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
    <header
      className={`sticky top-0 z-40 transition-all duration-300 w-full ${
        isScrolled
          ? "bg-white/80 backdrop-blur-xl shadow-md border-b border-slate-200/50 py-3"
          : "bg-white/95 backdrop-blur-md py-4 border-b border-slate-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        {/* Brand Logo & Text */}
        <button
          onClick={() => handleScrollTo("hero")}
          className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#002366] via-indigo-950 to-[#D4AF37] p-0.5 shadow-md flex items-center justify-center transform group-hover:rotate-6 transition-all duration-300">
            <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center text-[#002366] font-extrabold text-lg">
              S
            </div>
          </div>
          <div>
            <div className="text-sm font-bold tracking-tight text-[#002366] flex items-center gap-1 uppercase">
              SWASTIK
              <span className="flex items-center gap-0.5 text-[9px] font-semibold tracking-widest text-[#D4AF37] uppercase bg-[#D4AF37]/10 px-1 border border-[#D4AF37]/30 rounded">
                <Sparkles className="w-2 h-2 text-[#D4AF37] fill-[#D4AF37]" /> Clinic
              </span>
            </div>
            <div className="text-[10px] sm:text-[11px] font-medium tracking-wide text-slate-500 uppercase -mt-0.5 font-mono">
              Dental & Face Hospital
            </div>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-5">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleScrollTo(item.id)}
              className={`text-xs font-semibold tracking-wide uppercase transition-all duration-300 hover:text-[#002366] cursor-pointer relative py-1 ${
                activeSection === item.id
                  ? "text-[#002366]"
                  : "text-slate-600"
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#002366] to-[#D4AF37] rounded" />
              )}
            </button>
          ))}
        </nav>

        {/* Action Button & Menu Icon */}
        <div className="flex items-center gap-3">
          <a
            href={`tel:${CLINIC_INFO.phone}`}
            className="hidden md:flex items-center gap-2 text-xs font-bold text-[#002366] bg-slate-100 hover:bg-slate-200/80 border border-slate-200 px-3 py-2 rounded-lg transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#002366]" />
            <span>Call Now</span>
          </a>

          <button
            onClick={onBookClick}
            className="hidden sm:flex bg-[#002366] hover:bg-[#00133a] text-white text-xs font-bold px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer items-center gap-1.5"
          >
            <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Consult Priority</span>
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="xl:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 hover:text-slate-900 focus:outline-none cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Slide-down Drawer */}
      {isOpen && (
        <div className="xl:hidden bg-white/95 backdrop-blur-xl border-t border-slate-200 absolute top-full left-0 w-full shadow-2xl transition-all duration-300 z-30">
          <div className="px-4 py-5 space-y-3 flex flex-col">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleScrollTo(item.id)}
                className={`text-left text-sm font-semibold tracking-wide uppercase py-2 border-b border-slate-100 hover:text-[#002366] cursor-pointer ${
                  activeSection === item.id ? "text-[#002366] pl-2 border-l-2 border-[#D4AF37]" : "text-slate-600"
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="pt-4 grid grid-cols-2 gap-3">
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="flex items-center justify-center gap-2 text-xs font-bold text-center text-[#002366] bg-slate-100 border border-slate-200 py-3 rounded-lg hover:bg-slate-200 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>

              <button
                onClick={() => {
                  setIsOpen(false);
                  onBookClick();
                }}
                className="bg-[#002366] hover:bg-[#00133a] text-white text-xs font-bold py-3 rounded-lg text-center shadow transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4 text-[#D4AF37]" />
                <span>Book Now</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
