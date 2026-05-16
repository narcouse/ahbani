import React from 'react';
import { motion } from 'motion/react';

const steps = [
  {
    id: '01',
    title: 'Discovery',
    description: 'We dive deep into your business goals, target audience, and competition to build a solid foundation.'
  },
  {
    id: '02',
    title: 'Strategy & Planning',
    description: 'Our team crafts a customized roadmap including sitemaps, user flows, and marketing strategies.'
  },
  {
    id: '03',
    title: 'UI/UX Design',
    description: 'We bring your vision to life with modern, aesthetic, and user-centric designs that engage users.'
  },
  {
    id: '04',
    title: 'Development & Optimization',
    description: 'Our developers build your project using high-performance tech, ensuring speed and SEO readiness.'
  },
  {
    id: '05',
    title: 'Launch & Growth',
    description: 'We deploy your project and implement ongoing growth strategies to ensure long-term success.'
  }
];

export default function ProcessSnippet() {
  return (
    <section className="py-32 px-12 bg-slate-950 overflow-hidden relative border-t border-white/5">
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-amber-500 rounded-full blur-[150px]" />
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl space-y-4">
            <div className="flex items-center gap-3 text-amber-500 text-xs font-bold tracking-[0.3em] uppercase italic">
              <div className="h-[1px] w-8 bg-amber-500" /> Methodology
            </div>
            <h2 className="text-4xl md:text-7xl font-display font-bold text-white leading-tight serif italic">
              Our Proven Digital <br /> <span className="gold-gradient">Success Process</span>
            </h2>
          </div>
          <p className="text-slate-400 max-w-sm mb-2 italic">
            Efficiency meets creativity. We follow a structured approach to ensure every project exceeds expectations.
          </p>
        </div>

        <div className="relative">
          {/* Vertical line for desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-white/10" />

          <div className="space-y-20 lg:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`flex flex-col lg:flex-row items-center gap-12 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                <div className={`flex-1 w-full flex ${index % 2 === 0 ? 'lg:justify-end' : 'lg:justify-start'}`}>
                  <div className={`max-w-md p-10 card-glass border border-white/10 rounded-sm hover:border-amber-500/30 transition-all duration-500 group overflow-hidden relative ${
                    index % 2 === 0 ? 'lg:text-right text-left' : 'text-left'
                  }`}>
                    <div className="absolute -top-10 -right-10 w-24 h-24 bg-amber-500/5 blur-3xl group-hover:bg-amber-500/10 transition-all" />
                    <h3 className="text-2xl font-display font-bold text-white mb-4 serif italic">{step.title}</h3>
                    <p className="text-slate-400 leading-relaxed italic text-sm">
                      {step.description}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 w-16 h-16 rounded-sm bg-slate-900 border border-white/10 flex items-center justify-center text-amber-500 font-display font-bold text-xl shadow-[0_0_30px_rgba(245,158,11,0.1)] group-hover:bg-amber-500 group-hover:text-black transition-all">
                  {step.id}
                </div>

                <div className="flex-1 w-full hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
