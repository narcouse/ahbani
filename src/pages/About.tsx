import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Award, Zap, Coffee, Heart } from 'lucide-react';
import { SERVICES } from '@/constants';

const values = [
  { icon: Award, title: 'Expert Team', description: 'Professionals with years of industry experience across all digital domains.' },
  { icon: Zap, title: 'Modern Technology', description: 'Leveraging the latest tools and frameworks for maximum performance.' },
  { icon: Coffee, title: 'Reliable Support', description: 'Dedicated assistance and long-term planning for your business growth.' },
  { icon: Heart, title: 'Creative Approach', description: 'Thoughtful, unique solutions that make your brand stand out from the noise.' }
];

export default function About() {
  return (
    <div className="pt-20 bg-slate-950 min-h-screen text-white">
      {/* Title Hero */}
      <section className="py-24 px-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-amber-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-blue-900 rounded-full blur-[100px]" />
        </div>
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="max-w-4xl mx-auto relative z-10"
        >
          <div className="flex items-center justify-center gap-2 text-amber-500 font-semibold tracking-[0.2em] uppercase text-xs mb-4">
            <div className="h-[1px] w-8 bg-amber-500" /> Our Identity
          </div>
          <h1 className="text-5xl md:text-8xl font-display font-bold text-white mt-4 mb-8 leading-tight serif">
            Architects of the <span className="gold-gradient italic">Digital Era</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-2xl mx-auto italic">
            Empowering brands through cutting-edge technology and creative innovation. Based in Missoula, MT, serving growth-focused businesses worldwide.
          </p>
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="py-24 px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight serif italic">
                Crafting Digital Success Stories Since 2020
              </h2>
              <div className="space-y-6 text-slate-400 leading-relaxed text-lg italic">
                <p>
                  AHBANI LLC was founded with a singular vision: to bridge the gap between complex digital challenges and creative, effective solutions. We observed how many businesses struggled with fragmented digital strategies—a slow website, disjointed branding, or ineffective marketing.
                </p>
                <p>
                  We decided to change that by building a specialized agency that does it all, cohesively. From the first line of code to the final conversion funnel, we ensure every element of your digital presence works in harmony to drive your business forward.
                </p>
                <p>
                   Our team is comprised of expert developers, data-driven marketers, and visionary designers who all share a passion for excellence. We don't just work for our clients; we partner with them to achieve sustainable, long-term growth.
                </p>
              </div>
              <div className="flex flex-wrap gap-8 pt-4">
                {['Creative Precision', 'Expert Knowledge', 'Strategic Growth'].map(tag => (
                   <div key={tag} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full border border-amber-500 flex items-center justify-center">
                         <div className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-widest text-white">{tag}</span>
                   </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-lg overflow-hidden border border-white/10 glow-accent group">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1000"
                  alt="Studio Meeting"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 w-44 h-44 card-glass rounded-sm border border-white/10 flex flex-col items-center justify-center text-white z-20 shadow-2xl backdrop-blur-xl">
                 <span className="text-4xl font-display font-bold gold-gradient italic">98%</span>
                 <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-slate-500">Satisfaction</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 px-12 border-t border-white/5 bg-slate-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="space-y-4 max-w-xl">
              <div className="text-amber-500 text-xs font-bold uppercase tracking-widest italic tracking-[0.3em]">Our Principles</div>
              <h2 className="text-4xl font-display font-bold text-white serif italic">The Values That Define Us</h2>
              <p className="text-slate-400 italic">Integrity, innovation, and impact are at the heart of everything we do at AHBANI LLC.</p>
            </div>
            <div className="h-[1px] flex-grow bg-white/5 mx-12 hidden md:block" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-glass p-10 rounded-sm border border-white/10 hover:border-amber-500 transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 blur-3xl" />
                <div className="w-16 h-16 border border-white/10 rounded-sm flex items-center justify-center text-amber-500 mb-8 group-hover:bg-amber-500 group-hover:text-black transition-all shadow-xl">
                  <val.icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-4 text-white uppercase tracking-widest text-sm">{val.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed italic">
                  {val.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
