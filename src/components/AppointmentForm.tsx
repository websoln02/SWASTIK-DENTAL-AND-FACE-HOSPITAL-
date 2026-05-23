import React, { useState, useEffect } from "react";
import { 
  Calendar, 
  User, 
  Phone, 
  FileText, 
  Clock, 
  CheckCircle, 
  X,
  Sparkles, 
  Trash2,
  AlertCircle
} from "lucide-react";
import { CLINIC_INFO, TREATMENTS } from "../data";
import { Appointment } from "../types";

const TIME_SLOTS = [
  "09:30 AM - 10:30 AM",
  "10:30 AM - 11:30 AM",
  "11:30 AM - 12:30 PM",
  "04:30 PM - 05:30 PM",
  "05:30 PM - 06:30 PM",
  "06:30 PM - 07:30 PM",
  "07:30 PM - 08:30 PM"
];

interface AppointmentFormProps {
  preselectedTreatment?: string;
}

export default function AppointmentForm({ preselectedTreatment }: AppointmentFormProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [treatment, setTreatment] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [message, setMessage] = useState("");

  const [bookings, setBookings] = useState<Appointment[]>([]);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState("");

  // Populate preselected treatment from parent if available
  useEffect(() => {
    if (preselectedTreatment) {
      setTreatment(preselectedTreatment);
    }
  }, [preselectedTreatment]);

  // Load bookings from local storage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("swastik_bookings");
      if (stored) {
        setBookings(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Local storage lookup failed", e);
    }
  }, []);

  // Save bookings utility
  const saveBookings = (newBookings: Appointment[]) => {
    setBookings(newBookings);
    try {
      localStorage.setItem("swastik_bookings", JSON.stringify(newBookings));
    } catch (e) {
      console.error("Saving to local storage failed", e);
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    // Validation
    if (!fullName.trim()) {
      setFormError("Kindly supply your full structural name.");
      return;
    }
    if (!phone.match(/^[6-9]\d{9}$/)) {
      setFormError("Kindly supply a valid 10-digit Indian Mobile Number.");
      return;
    }
    if (!treatment) {
      setFormError("Kindly select a targeted dental or facial therapy.");
      return;
    }
    if (!date) {
      setFormError("Kindly select your preferred consultation date.");
      return;
    }
    if (!timeSlot) {
      setFormError("Kindly select an active operating hour slot.");
      return;
    }

    // Success payload
    const newAppointment: Appointment = {
      id: "book-" + Date.now(),
      fullName: fullName.trim(),
      phone,
      treatment,
      date,
      timeSlot,
      message: message.trim(),
      status: "confirmed", // Real-time confirmed status for delight!
      createdAt: new Date().toLocaleDateString("en-IN")
    };

    const updatedBookings = [newAppointment, ...bookings];
    saveBookings(updatedBookings);
    setFormSuccess(true);

    // Reset Form Input State
    setFullName("");
    setPhone("");
    setTreatment("");
    setDate("");
    setTimeSlot("");
    setMessage("");
  };

  const handleDeleteBooking = (id: string) => {
    const updated = bookings.filter(b => b.id !== id);
    saveBookings(updated);
  };

  // Get current date formatted for date limits (no past dates)
  const getTodayDateStr = () => {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();
    return `${yyyy}-${mm}-${dd}`;
  };

  return (
    <section id="appointment-booking" className="py-20 bg-[#f4f6fa] relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D4AF37]/10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase bg-[#002366]/10 px-3.5 py-1 border border-[#002366]/10 rounded-full font-mono">
            SECURE PRIORITY CONSULTATION
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-[#002366] mt-4 leading-tight">
            Schedule Your Visit Today
          </h2>
          <p className="text-slate-500 mt-3 font-light text-sm sm:text-base">
            Book your consultation securely. Upon submitting, our scheduling officers will assign your designated 
            specialist and confirm details instantly. Feel free to call us anytime at {CLINIC_INFO.phone}.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Block: Luxury booking form (Glassmorphic) */}
          <div className="lg:col-span-7 bg-white/70 backdrop-blur-xl p-6 sm:p-10 rounded-3xl shadow-2xl border border-white">
            
            {formSuccess && (
              <div className="mb-8 p-5 bg-emerald-50 rounded-2xl border border-emerald-200 text-slate-900 flex justify-between items-start gap-4">
                <div className="flex gap-3">
                  <CheckCircle className="w-6 h-6 text-emerald-600 shrink-0" />
                  <div>
                    <h3 className="text-sm font-bold text-slate-950">Appointment Secured Successfully!</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Your booking has been registered. Our patient desk will send your digital token via WhatsApp on your phone instantly. 
                      You can inspect or delete this session under &ldquo;My Active Bookings&rdquo; block below.
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setFormSuccess(false)}
                  className="text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}

            {formError && (
              <div className="mb-8 p-4 bg-rose-50 rounded-2xl border border-rose-200 text-slate-900 flex gap-2.5 items-center">
                <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />
                <span className="text-xs font-semibold text-rose-800">{formError}</span>
              </div>
            )}

            <form onSubmit={handleBookingSubmit} className="space-y-6 select-none">
              
              <div className="grid sm:grid-cols-2 gap-6">
                
                {/* Full name input */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-[#002366]" /> Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-white/50 border border-slate-250 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] rounded-xl py-3 px-4 text-xs outline-none transition-all placeholder-slate-450 font-medium"
                  />
                </div>

                {/* Phone input */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-[#002366]" /> Contact Number
                  </label>
                  <input
                    type="tel"
                    required
                    pattern="[6-9][0-9]{9}"
                    placeholder="10-digit mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-white/50 border border-slate-250 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] rounded-xl py-3 px-4 text-xs outline-none transition-all placeholder-slate-450 font-medium"
                  />
                  <span className="text-[10px] text-slate-400 font-normal">e.g., 9106855351</span>
                </div>

              </div>

              <div className="grid sm:grid-cols-1 gap-6">
                
                {/* Treatment Selection dropdown */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5 text-[#002366]" /> Treatment Required
                  </label>
                  <select
                    value={treatment}
                    required
                    onChange={(e) => setTreatment(e.target.value)}
                    className="w-full bg-white/50 border border-slate-250 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] rounded-xl py-3 px-4 text-xs outline-none transition-all text-slate-700 font-medium"
                  >
                    <option value="">-- Choose treatment category --</option>
                    <optgroup label="Advanced Dental Treatments">
                      {TREATMENTS.filter(t => t.category === "dental").map(t => (
                        <option key={t.id} value={t.title}>{t.title}</option>
                      ))}
                    </optgroup>
                    <optgroup label="Premium Facial Aesthetics">
                      {TREATMENTS.filter(t => t.category === "aesthetic").map(t => (
                        <option key={t.id} value={t.title}>{t.title}</option>
                      ))}
                    </optgroup>
                    <optgroup label="Preventative Case Management">
                      {TREATMENTS.filter(t => t.category === "preventive").map(t => (
                        <option key={t.id} value={t.title}>{t.title}</option>
                      ))}
                    </optgroup>
                  </select>
                </div>

              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                
                {/* Preferred Date */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#002366]" /> Preferred Date
                  </label>
                  <input
                    type="date"
                    required
                    min={getTodayDateStr()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-white/50 border border-slate-250 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] rounded-xl py-3 px-4 text-xs outline-none transition-all text-slate-700 font-mono font-medium"
                  />
                </div>

                {/* Preferred Time Slot */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#002366]" /> Preferred Slot
                  </label>
                  <select
                    value={timeSlot}
                    required
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full bg-white/50 border border-slate-250 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] rounded-xl py-3 px-4 text-xs outline-none transition-all text-slate-700 font-medium"
                  >
                    <option value="">-- Choose preferred hours --</option>
                    {TIME_SLOTS.map((slot, sIdx) => (
                      <option key={sIdx} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>

              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono flex items-center gap-1">
                  Message / Concern (Optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Describe your pain, symptoms, or cosmetic requirements..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-white/50 border border-slate-250 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] rounded-xl py-3 px-4 text-xs outline-none transition-all placeholder-slate-450 font-medium"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full bg-[#D4AF37] hover:bg-[#b59124] text-[#002366] font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 text-xs uppercase tracking-widest cursor-pointer flex items-center justify-center gap-2 border border-white/20"
              >
                <Sparkles className="w-4 h-4 text-[#002366] fill-[#002366] animate-pulse" />
                <span>Confirm Priority Treatment Slot</span>
              </button>

            </form>

          </div>

          {/* Right Block: Details and My active bookings */}
          <div className="lg:col-span-5 space-y-8 select-none">
            
            {/* Quick Consultation Information card (Royal Blue + Gold Accent) */}
            <div className="bg-gradient-to-tr from-[#002366] to-[#00133a] rounded-3xl p-8 text-white border border-[#D4AF37]/20 space-y-6 shadow-xl">
              <span className="text-[10px] font-extrabold text-[#D4AF37] tracking-widest uppercase font-mono bg-[#D4AF37]/10 border border-[#D4AF37]/20 px-3 py-1 rounded">
                PATIENT NOTICE
              </span>
              <h3 className="text-xl font-bold font-display leading-tight text-white">Elite Patient Onboarding</h3>
              <p className="text-slate-300 text-xs leading-relaxed font-light">
                As a state-of-the-art dental hospital in Vadodara, we prioritize structured bookings to ensure that physical wait periods are under 10 minutes.
              </p>

              <div className="space-y-4 pt-4 border-t border-white/10">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/20 border border-[#D4AF37]/35 flex items-center justify-center shrink-0">
                    <span className="text-xs font-bold text-[#D4AF37]">01</span>
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white">Fast Appointment Confirmation</h5>
                    <p className="text-[11px] text-slate-300">Your token confirms date and hours instantly.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/20 border border-[#D4AF37]/35 flex items-center justify-center shrink-0">
                    <span className="text-xs font-bold text-[#D4AF37]">02</span>
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white">Comprehensive Initial Scan</h5>
                    <p className="text-[11px] text-slate-300">Includes visual diagnostic checks and doctor consultation.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* My Bookings Tracker (Glassmorphic) */}
            <div className="bg-white/75 backdrop-blur-xl rounded-3xl p-6 border border-white shadow-xl space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                <h4 className="text-xs font-semibold uppercase tracking-widest text-[#002366] font-mono flex items-center gap-1">
                  <span>My Active Bookings</span>
                </h4>
                <span className="text-[10px] text-[#002366] font-bold font-mono bg-[#002366]/5 px-2.5 py-0.5 rounded-full">
                  {bookings.length} Sessions
                </span>
              </div>

              {bookings.length > 0 ? (
                <div className="space-y-4 max-h-[290px] overflow-y-auto pr-1">
                  {bookings.map((b) => (
                    <div 
                      key={b.id}
                      className="bg-white/50 backdrop-blur-sm hover:bg-white/80 p-4 rounded-2xl border border-slate-205 flex justify-between items-start gap-3 transition-colors text-xs"
                    >
                      <div className="space-y-1.5 flex-grow">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                          <span className="font-bold text-slate-900">{b.fullName}</span>
                        </div>
                        <div className="text-[11px] text-slate-600">
                          <span className="font-bold text-slate-700">Treatment:</span> {b.treatment}
                        </div>
                        <div className="text-[10px] text-slate-500 font-medium grid grid-cols-2 gap-y-1 pt-1 font-mono">
                          <div>📅 {b.date}</div>
                          <div>🕒 {b.timeSlot}</div>
                        </div>
                        <div className="text-[9px] text-emerald-800 bg-emerald-500/10 border border-emerald-500/20 inline-block px-2 py-0.5 rounded-md font-bold uppercase tracking-wider">
                          Status: {b.status.toUpperCase()}
                        </div>
                      </div>
                      
                      <button
                        onClick={() => handleDeleteBooking(b.id)}
                        className="p-1 px-2 rounded-lg bg-white border border-slate-200 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition-colors cursor-pointer shrink-0 inline-flex items-center gap-1 text-[11px] text-slate-400"
                        title="Cancel appointment slot"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Cancel</span>
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center p-8 text-xs text-slate-400 select-none">
                  No bookings registered in current browser session. Fill out the booking form to secure a consultant token immediately.
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
