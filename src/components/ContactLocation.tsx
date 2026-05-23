import { MapPin, Phone, Mail, Clock, ShieldCheck, ExternalLink, Compass } from "lucide-react";
import { CLINIC_INFO } from "../data";

export default function ContactLocation() {
  const googleMapSearchUrl = "https://maps.google.com/?q=Swastik+Dental+%26+Face+Clinic+Karelibagh+Vadodara";

  return (
    <section id="contact" className="py-20 bg-slate-50 relative select-none">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-[#be903c] uppercase bg-amber-500/10 px-3.5 py-1 border border-amber-500/20 rounded-full font-mono">
            GET IN TOUCH & VISIT US
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-slate-900 mt-4 leading-tight">
            Our Elite Facility in Vadodara
          </h2>
          <p className="text-slate-500 mt-3 font-light text-sm sm:text-base">
            Visit Swastik Dental And Face Hospital to experience luxury dental care first-hand. 
            We are centrally located with direct parking and convenient elevator access.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Core Contact info (Col span 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            
            <div className="space-y-6">
              <h3 className="text-xl font-bold font-display text-slate-900">Hospital Contact & Locational Guide</h3>
              <p className="text-slate-500 text-xs font-light leading-relaxed">
                Our hospital is located above Ujjivan Bank on Harni Rd, Outside Karelibagh, Vadodara. 
                We provide a comfortable atmosphere, state-of-the-art diagnostic imaging, and dental consulting rooms.
              </p>

              {/* Contact list boxes */}
              <div className="space-y-4">
                
                {/* Address info block */}
                <div className="flex gap-4 p-4 bg-white rounded-2xl border border-slate-200/50 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 border border-blue-100/50">
                    <MapPin className="w-5 h-5 text-blue-900" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest font-mono">Hospital Address</h4>
                    <p className="text-slate-600 text-xs leading-relaxed font-light font-sans">
                      {CLINIC_INFO.address}
                    </p>
                    <a
                      href={googleMapSearchUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-blue-900 border-b border-blue-950 font-bold text-[10px] uppercase tracking-wider hover:text-amber-600 hover:border-amber-600 transition-colors pt-2.5"
                    >
                      <Compass className="w-3.5 h-3.5" />
                      <span>Get Instant Directions via GPS</span>
                    </a>
                  </div>
                </div>

                {/* Hours block */}
                <div className="flex gap-4 p-4 bg-white rounded-2xl border border-slate-200/50 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 border border-blue-100/50">
                    <Clock className="w-5 h-5 text-blue-900" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest font-mono">Clinic Timings</h4>
                    <p className="text-slate-600 text-xs font-light leading-snug">
                      {CLINIC_INFO.timings}
                    </p>
                    <span className="text-[10px] font-bold text-emerald-600 mt-1 block">
                      ⏰ Open till 8:30 PM
                    </span>
                  </div>
                </div>

                {/* Direct Ph / Email */}
                <div className="flex gap-4 p-4 bg-white rounded-2xl border border-slate-200/50 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 border border-blue-100/50">
                    <Phone className="w-5 h-5 text-blue-900" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest font-mono">Direct Priority Desk</h4>
                    <div className="text-slate-700 text-xs font-bold">
                      Phone: <a href={`tel:${CLINIC_INFO.phone}`} className="hover:text-amber-600 underline text-blue-950">{CLINIC_INFO.phone}</a>
                    </div>
                    <div className="text-slate-500 text-xs font-normal">
                      Email: <a href={`mailto:${CLINIC_INFO.email}`} className="hover:underline">{CLINIC_INFO.email}</a>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Landmarks / Navigation checklist */}
            <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-2xl space-y-2">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest font-mono">Key Landmarks for Reference</h4>
              <ul className="space-y-1.5 text-[11px] text-slate-600 font-light font-sans">
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-900"></span>
                  <span>Above <span className="font-semibold text-slate-700">Ujjivan Small Finance Bank</span> on Harni Road</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-900"></span>
                  <span>Directly adjacent to the popular <span className="font-semibold text-slate-700">Basundi Restaurant</span></span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-900"></span>
                  <span>Located near <span className="font-semibold text-slate-700">Doshi Hospital</span> inside Narayan Elegance</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Right Column: Google Maps (Col span 7) */}
          <div className="lg:col-span-7 bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-200 flex flex-col min-h-[450px]">
            
            {/* Embedded Google Web Map iFrame */}
            <iframe
              src={CLINIC_INFO.mapEmbedUrl}
              className="w-full flex-grow border-0 min-h-[350px]"
              title={`${CLINIC_INFO.name} Location Maps`}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>

            {/* GPS Nav guidance bar at the bottom */}
            <div className="p-4 bg-slate-900 text-white flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-slate-800">
              <div className="text-center sm:text-left">
                <div className="text-xs font-bold text-amber-400 font-mono text-[10px] uppercase tracking-wider">OFFICIAL MAP REGISTRY</div>
                <div className="text-xs font-bold font-display">Navigate with Apple / Google Maps</div>
              </div>
              <a
                href={googleMapSearchUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-xs py-2 px-4 rounded-xl shadow cursor-pointer transition-all duration-300 flex items-center gap-1 active:scale-95"
              >
                <span>Navigate via Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
