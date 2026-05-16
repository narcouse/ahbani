import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Globe, TrendingUp, Search, Palette, Layout, BarChart3 } from 'lucide-react';
import { SERVICES } from '@/constants';
import { Link } from 'react-router-dom';

const iconMap: Record<string, React.ReactNode> = {
  Globe: <Globe size={32} />,
  TrendingUp: <TrendingUp size={32} />,
  Search: <Search size={32} />,
  Palette: <Palette size={32} />,
  Layout: <Layout size={32} />,
  BarChart3: <BarChart3 size={32} />,
};

export default function ServicesSnippet() {
  return (
    <section className="py-32 px-12 bg-slate-950 overflow-hidden relative border-t border-white/5" id="services">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-900/5 blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl space-y-4">
            <div className="flex items-center gap-3 text-amber-500 font-semibold tracking-[0.3em] uppercase text-xs italic">
              <div className="h-[1px] w-8 bg-amber-500" /> Premium Services
            </div>
            <h2 className="text-4xl md:text-7xl font-display font-bold text-white serif italic">Elevate Your <span className="gold-gradient">Digital Presence</span></h2>
          </div>
          <p className="text-slate-400 text-xl font-medium italic max-w-sm mb-2">
            Comprehensive solutions tailored to your business needs, from strategy to execution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group card-glass p-12 rounded-sm border border-white/5 hover:border-amber-500/30 transition-all duration-700 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-[80px] group-hover:bg-amber-500/10 transition-all" />
              <div className="text-amber-500 mb-10 w-16 h-16 border border-white/10 rounded-sm flex items-center justify-center group-hover:bg-amber-500 group-hover:text-black transition-all duration-500 shadow-xl">
                <div className="scale-110">
                  {iconMap[service.icon]}
                </div>
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-6 serif italic group-hover:text-amber-500 transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-400 mb-10 leading-relaxed text-sm italic">
                {service.description}
              </p>
              <Link
                to={`/services#${service.id}`}
                className="text-[10px] font-bold text-white uppercase tracking-[0.3em] border-b border-white/10 pb-2 w-fit flex items-center gap-3 hover:border-amber-500 transition-all italic active:scale-95"
              >
                Explore Details &rarr;
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
