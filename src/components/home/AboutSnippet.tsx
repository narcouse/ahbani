import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const skills = [
  { name: 'Web Development', level: 95 },
  { name: 'Digital Marketing', level: 90 },
  { name: 'SEO Optimization', level: 88 },
  { name: 'Brand Strategy', level: 85 },
  { name: 'Content Creation', level: 87 },
];

export default function AboutSnippet() {
  return (
    <section className="py-32 px-12 bg-slate-950 overflow-hidden relative border-t border-white/5">
      {/* Subtle Background Blobs */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-amber-500 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-sm overflow-hidden border border-white/10 glow-accent group">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1000"
                alt="Our Team"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-10 -right-10 w-40 h-40 card-glass border border-white/10 rounded-sm flex flex-col items-center justify-center p-6 backdrop-blur-xl">
               <div className="text-amber-500 text-3xl font-display font-bold italic underline decoration-white/20 underline-offset-4">Agency</div>
               <div className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] mt-2">Focused on Growth</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-10"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-3 text-amber-500 font-semibold tracking-[0.3em] uppercase text-xs italic">
                <div className="h-[1px] w-8 bg-amber-500" /> Executive Mission
              </div>
              <h2 className="text-5xl md:text-7xl font-display font-bold text-white leading-[1.1] serif italic">
                Innovation <br /> Meets <span className="gold-gradient">Results</span>
              </h2>
              <p className="text-slate-400 leading-relaxed text-xl italic font-medium">
                "AHBANI LLC is where creativity meets technical mastery. Every brand deserves a powerful digital legacy."
              </p>
            </div>

            <div className="space-y-8">
              {skills.map((skill) => (
                <div key={skill.name} className="space-y-3">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500 italic">
                    <span>{skill.name}</span>
                    <span className="text-white">{skill.level}%</span>
                  </div>
                  <div className="h-[2px] bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "circOut" }}
                      className="h-full bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.6)]"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-x-10 gap-y-6 pt-10 border-t border-white/5">
              {['Creative Approach', 'Expert Team', 'Custom Solutions'].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-white">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
