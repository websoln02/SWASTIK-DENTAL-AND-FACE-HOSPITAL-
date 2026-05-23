import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  FileCheck, 
  Sparkles, 
  ShieldAlert, 
  Activity, 
  UserCheck, 
  Heart, 
  Award, 
  Smile, 
  Shield, 
  User, 
  Clock, 
  CheckCircle, 
  Search, 
  ArrowRight, 
  X,
  Calendar
} from "lucide-react";
import { TREATMENTS } from "../data";
import { Treatment } from "../types";

// Icon resolver utility
const renderTreatmentIcon = (iconName: string, className = "w-6 h-6 text-blue-900") => {
  switch (iconName) {
    case "FileCheck": return <FileCheck className={className} />;
    case "Sparkles": return <Sparkles className={className} />;
    case "ShieldAlert": return <ShieldAlert className={className} />;
    case "Activity": return <Activity className={className} />;
    case "UserCheck": return <UserCheck className={className} />;
    case "Heart": return <Heart className={className} />;
    case "Award": return <Award className={className} />;
    case "Smile": return <Smile className={className} />;
    case "Shield": return <Shield className={className} />;
    case "User": return <User className={className} />;
    default: return <Sparkles className={className} />;
  }
};

interface TreatmentsProps {
  onBookClick: (treatmentTitle?: string) => void;
}

export default function Treatments({ onBookClick }: TreatmentsProps) {
  const [selectedCategory, setSelectedCategory] = useState<"all" | "dental" | "aesthetic" | "preventive">("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeModalTreatment, setActiveModalTreatment] = useState<Treatment | null>(null);

  // Filters
  const filteredTreatments = TREATMENTS.filter(treatment => {
    const matchesCategory = selectedCategory === "all" || treatment.category === selectedCategory;
    const matchesSearch = treatment.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          treatment.shortDesc.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categoryTabs = [
    { id: "all", label: "All Treatments" },
    { id: "dental", label: "Specialist Dental Care" },
    { id: "aesthetic", label: "Facial Aesthetics" },
    { id: "preventive", label: "Preventive Care" },
  ];

  return (
    <section id="treatments" className="py-20 bg-[#f4f6fa] relative">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase bg-[#002366]/10 px-3.5 py-1 border border-[#002366]/15 rounded-full font-mono">
            OUR COMPREHENSIVE SPECIALTIES
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-[#002366] mt-4 leading-tight">
            Premium Clinical Services Design
          </h2>
          <p className="text-slate-500 mt-3 font-light text-sm sm:text-base">
            From computer-guided permanent titanium implants to high-end non-surgical facial aesthetics, 
            we synchronize biological dentistry with beautiful confidence makeovers.
          </p>
        </div>

        {/* Search and Filters Controller Block (Glassmorphic) */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6 mb-12 bg-white/70 backdrop-blur-xl p-4 sm:p-5 rounded-2xl shadow-xl border border-white">
          
          {/* Tabs */}
          <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
            {categoryTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  selectedCategory === tab.id
                    ? "bg-[#002366] text-white shadow-md shadow-[#002366]/15"
                    : "bg-white/50 text-slate-700 hover:bg-white/80 border border-slate-200/50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-80">
            <input
              type="text"
              placeholder="Search treatments (e.g., veneers, implants...)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/50 border border-slate-200 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] text-xs py-3 pl-10 pr-4 rounded-xl outline-none transition-all placeholder-slate-400 font-medium"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm("")}
                className="text-xs text-slate-400 hover:text-slate-600 absolute right-3 top-1/2 transform -translate-y-1/2"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

        </div>

        {/* Services Grid */}
        <motion.div 
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout mr-4">
            {filteredTreatments.map((treatment, index) => (
              <motion.div
                key={treatment.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white/70 backdrop-blur-md rounded-2xl border border-white/50 overflow-hidden shadow-lg hover:shadow-2xl hover:border-[#D4AF37]/50 transition-all duration-300 flex flex-col group h-full"
              >
                {/* Treatment Image (small preview) */}
                <div className="relative h-48 overflow-hidden bg-slate-100 shrink-0">
                  <img
                    src={treatment.image}
                    alt={treatment.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                  
                  {/* Category Pill Tag */}
                  <span className="absolute top-3 left-3 bg-[#002366]/80 backdrop-blur-md text-[#D4AF37] text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md shadow border border-white/10 tracking-wider font-mono">
                    {treatment.category === "dental" ? "Dental" : treatment.category === "aesthetic" ? "Facial Aesthetic" : "Preventive"}
                  </span>

                  {/* Icon Block floating */}
                  <div className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white flex items-center justify-center shadow">
                    {renderTreatmentIcon(treatment.iconName, "w-5 h-5 text-[#002366]")}
                  </div>
                </div>

                {/* Card Info Box */}
                <div className="p-6 flex flex-col flex-grow space-y-3 justify-between">
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-[#002366] font-display group-hover:text-[#be903c] transition-colors">
                      {treatment.title}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed font-light line-clamp-2">
                      {treatment.shortDesc}
                    </p>
                  </div>

                  {/* Bottom details block */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                    <button
                      onClick={() => setActiveModalTreatment(treatment)}
                      className="text-xs font-bold text-[#002366] group-hover:text-[#D4AF37] transition-colors flex items-center gap-1 hover:underline cursor-pointer"
                    >
                      <span>Explore Therapy</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => onBookClick(treatment.title)}
                      className="text-[11px] font-bold bg-white border border-slate-205 hover:bg-[#D4AF37] hover:text-[#002366] text-slate-800 px-3 py-1.5 rounded-lg transition-all duration-300 cursor-pointer"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty Search fallback */}
        {filteredTreatments.length === 0 && (
          <div className="text-center bg-white border border-slate-200 rounded-3xl p-12 max-w-lg mx-auto mt-6">
            <ShieldAlert className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-sm font-bold text-slate-800">No treatments match your search queries</h3>
            <p className="text-xs text-slate-500 mt-2">Try looking for general topics, or switch the category bar to All Treatments.</p>
            <button
              onClick={() => { setSearchTerm(""); setSelectedCategory("all"); }}
              className="bg-blue-900 hover:bg-blue-950 text-white text-xs font-semibold px-4 py-2 rounded-lg mt-4 cursor-pointer"
            >
              Clear Filters
            </button>
          </div>
        )}

      </div>

      {/* Luxury Treatment Drawer Modal */}
      <AnimatePresence>
        {activeModalTreatment && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop cover */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModalTreatment(null)}
              className="fixed inset-0 bg-slate-900"
            />

            {/* Content Container (Frosted Glass dialog layout) */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white/80 backdrop-blur-2xl rounded-3xl overflow-hidden shadow-2xl relative z-10 w-full max-w-2xl border border-white/60"
            >
              {/* Header Image Accent */}
              <div className="relative h-56 bg-slate-100">
                <img
                  src={activeModalTreatment.image}
                  alt={activeModalTreatment.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent pointer-events-none" />
                
                {/* Close Button */}
                <button
                  onClick={() => setActiveModalTreatment(null)}
                  className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full backdrop-blur-sm cursor-pointer border border-white/10"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Title overlay inside visual */}
                <div className="absolute bottom-5 left-6 right-6 text-white space-y-1">
                  <div className="text-[10px] font-bold tracking-widest text-[#D4AF37] uppercase font-mono bg-[#002366]/80 inline-block px-2.5 py-0.5 rounded border border-[#D4AF37]/10">
                    {activeModalTreatment.category} Specialties
                  </div>
                  <h3 className="text-2xl font-bold font-display leading-tight">{activeModalTreatment.title}</h3>
                </div>
              </div>

              {/* Body Text Information */}
              <div className="p-6 md:p-8 space-y-6">
                
                {/* Long description text */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">Therapeutic Profile Overview</h4>
                  <p className="text-slate-600 text-[13px] leading-relaxed font-light">
                    {activeModalTreatment.longDesc}
                  </p>
                </div>

                {/* Timing info / Benefits grid info */}
                <div className="grid md:grid-cols-12 gap-6 pt-2">
                  
                  {/* Left timing details */}
                  <div className="md:col-span-4 bg-slate-100/60 p-4 rounded-xl border border-slate-200/50 space-y-2">
                    <div className="flex items-center gap-2 text-slate-800 font-bold text-xs font-mono">
                      <Clock className="w-4 h-4 text-[#002366]" />
                      <span>EST. DURATION</span>
                    </div>
                    <div className="text-xs font-extrabold text-[#D4AF37]">{activeModalTreatment.duration}</div>
                    <p className="text-[10px] text-slate-500 font-normal leading-tight">Stated times are average indicators. Actual scheduling aligns with patient details.</p>
                  </div>

                  {/* Right key benefits checklist */}
                  <div className="md:col-span-8 space-y-3">
                    <h5 className="text-xs font-bold text-slate-800 uppercase tracking-widest font-mono">Treatment Advantages</h5>
                    <ul className="space-y-2">
                      {activeModalTreatment.benefits.map((benefit, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2 text-slate-600 text-xs font-normal">
                          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Call to Actions inside pop */}
                <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-end items-center gap-3">
                  <button
                    onClick={() => setActiveModalTreatment(null)}
                    className="w-full sm:w-auto text-xs font-semibold text-slate-500 hover:text-slate-800 px-5 py-3 rounded-xl transition-all cursor-pointer"
                  >
                    Close Information
                  </button>

                  <button
                    onClick={() => {
                      onBookClick(activeModalTreatment.title);
                      setActiveModalTreatment(null);
                    }}
                    className="w-full sm:w-auto bg-[#002366] hover:bg-[#00143d] text-white font-bold px-6 py-3 rounded-xl transition-all text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg border border-white/10"
                  >
                    <Calendar className="w-4 h-4 text-[#D4AF37]" />
                    <span>Schedule Dynamic Consultation</span>
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
