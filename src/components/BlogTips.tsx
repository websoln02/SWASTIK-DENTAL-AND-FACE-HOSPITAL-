import { BLOG_PREVIEWS } from "../data";
import { ArrowRight, Clock, Star, Sparkles } from "lucide-react";

export default function BlogTips() {
  return (
    <section id="dental-tips" className="py-20 bg-white relative select-none">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-amber-500 uppercase bg-amber-50 px-3.5 py-1 border border-amber-200/50 rounded-full font-mono">
            CLINICAL INTEL & WELLNESS
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-slate-900 mt-4 leading-tight">
            Latest Dental Care & Facial Tips
          </h2>
          <p className="text-slate-500 mt-3 font-light text-sm sm:text-base">
            Read medical insights from our specialist doctors, focused on maintaining vibrant enamel, 
            learning aligner hygiene, and achieving harmonious facial aging results.
          </p>
        </div>

        {/* Blogs grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_PREVIEWS.map((blog, bIdx) => {
            return (
              <article
                key={blog.id}
                className="bg-slate-50/50 rounded-2xl overflow-hidden border border-slate-200/50 flex flex-col justify-between hover:bg-white hover:shadow-xl hover:border-amber-400/40 transition-all duration-300 group"
              >
                
                {/* Blog Image */}
                <div className="relative h-48 bg-slate-200 overflow-hidden shrink-0">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute top-4 left-4 bg-white/95 text-slate-900 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded shadow whitespace-nowrap">
                    {blog.category}
                  </span>
                </div>

                {/* Content Box */}
                <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                  
                  <div className="space-y-2">
                    {/* Date and timing */}
                    <div className="flex items-center gap-3 text-slate-400 font-mono text-[9px] uppercase tracking-wider font-bold">
                      <span>📅 {blog.date}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {blog.readTime}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-slate-950 leading-snug font-display group-hover:text-blue-900 transition-colors line-clamp-2">
                      {blog.title}
                    </h3>
                    
                    <p className="text-slate-500 text-xs font-light leading-relaxed line-clamp-3">
                      {blog.excerpt}
                    </p>
                  </div>

                  {/* Read More button trigger */}
                  <div className="pt-4 border-t border-slate-200/40 mt-auto">
                    <span
                      className="text-xs font-bold text-slate-800 group-hover:text-amber-500 transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <span>Read Full Insight</span>
                      <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>

                </div>

              </article>
            );
          })}
        </div>

        {/* Quick Tips Alert box */}
        <div className="mt-12 bg-[#fefcf3] rounded-2xl border border-[#f3e6c3] p-5 flex items-start gap-4 max-w-4xl mx-auto">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5 text-amber-500" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wider font-mono">Quick Gold Tip of the Day</h4>
            <p className="text-slate-700 text-xs mt-1 leading-relaxed font-light font-sans">
              Always brush your teeth twice daily utilizing a soft-bristled toothbrush to protect your delicate enamel surface. 
              Avoid sugary aerated beverages late at night, and ensure you schedule a scaling/cleanup appointment once every six months to prevent deep-set tartar infection.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
