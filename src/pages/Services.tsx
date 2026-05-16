import React from 'react';
import { motion } from 'motion/react';
import { Globe, TrendingUp, Search, Palette, Layout, BarChart3, CheckCircle2, ArrowRight } from 'lucide-react';
import { SERVICES } from '@/constants';
import { Link } from 'react-router-dom';

const iconMap: Record<string, React.ReactNode> = {
  Globe: <Globe size={48} />,
  TrendingUp: <TrendingUp size={48} />,
  Search: <Search size={48} />,
  Palette: <Palette size={48} />,
  Layout: <Layout size={48} />,
  BarChart3: <BarChart3 size={48} />,
};

export default function Services() {
  return (
    <div className="pt-20 bg-slate-950 min-h-screen">
      {/* Header */}
      <section className="py-24 px-12 text-center relative overflow-hidden text-white">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-amber-500 rounded-full blur-[120px]" />
        </div>
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="max-w-4xl mx-auto relative z-10"
        >
          <div className="flex items-center justify-center gap-2 text-amber-500 font-semibold tracking-[0.2em] uppercase text-xs mb-4">
            <div className="h-[1px] w-8 bg-amber-500" /> Our Expertise
          </div>
          <h1 className="text-5xl md:text-8xl font-display font-bold mb-8 leading-tight serif">
            Premium <span className="gold-gradient italic">Digital Solutions</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-2xl mx-auto italic">
            Tailored strategies designed to elevate your brand and drive sustainable growth in the online marketplace.
          </p>
        </motion.div>
      </section>

      {/* Services List */}
      <section className="py-24 px-12">
        <div className="max-w-7xl mx-auto space-y-32">
          {SERVICES.map((service, i) => (
            <div
              key={service.id}
              id={service.id}
              className={`flex flex-col lg:flex-row items-center gap-20 ${
                i % 2 !== 0 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="lg:w-1/2"
              >
                <div className="relative group p-2 card-glass rounded-xl glow-accent">
                   <div className="aspect-[4/3] rounded-lg overflow-hidden">
                     <img
                       src={service.image}
                       alt={service.title}
                       className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                       referrerPolicy="no-referrer"
                     />
                   </div>
                   <div className="absolute -bottom-8 -right-8 w-1/3 aspect-square bg-amber-500 rounded-lg flex items-center justify-center text-black shadow-2xl hidden md:flex hover:scale-110 transition-transform">
                     {iconMap[service.icon]}
                   </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="lg:w-1/2 space-y-8"
              >
                <div className="space-y-6">
                  <div className="flex items-center gap-2 text-amber-500 font-semibold tracking-[0.2em] uppercase text-xs">
                    <div className="h-[1px] w-8 bg-amber-500" /> Premium Service
                  </div>
                  <h2 className="text-4xl md:text-5xl font-display font-bold text-white leading-tight serif">
                    {service.title}
                  </h2>
                  <p className="text-slate-400 text-lg leading-relaxed">
                    {service.longDescription}
                  </p>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                  {['Dedicated Strategy', 'Expert Implementation', 'Quality Check', 'Growth Analysis'].map(feature => (
                    <li key={feature} className="flex items-center gap-3 text-slate-300 font-medium text-sm">
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-4 text-white font-bold uppercase text-xs tracking-[0.2em] pt-8 group border-b border-white/10 pb-2 hover:border-amber-500 transition-all"
                >
                  Configure My Project
                  <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform text-amber-500" />
                </Link>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-12 border-t border-white/5 overflow-hidden relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-amber-500 font-semibold tracking-[0.2em] uppercase text-xs">
                <div className="h-[1px] w-8 bg-amber-500" /> AHBANI LLC Advantage
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white leading-[1.1] serif">
                Built for <br/><span className="gold-gradient italic">Results</span>
              </h2>
              <p className="text-slate-400 leading-relaxed text-lg">
                We combine technical superiority with creative vision to ensure your digital assets are not just beautiful, but high-converting.
              </p>
            </div>
            
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                { title: 'Custom Solutions', text: 'No templates. Every line of code and pixel is tailored to your business.' },
                { title: 'Expert Team', text: 'Our engineers are masters of frontend and backend performance.' },
                { title: 'Growth-Focused', text: 'We don\'t just launch; we scale your business with analytics.' },
                { title: 'Modern Tech', text: 'Using the fastest stacks for lightning-speed user experiences.' }
              ].map((item, i) => (
                <div key={i} className="p-10 rounded-lg card-glass hover:border-amber-500/50 transition-all group">
                   <h3 className="text-lg font-bold mb-4 text-white flex items-center gap-2">
                     <span className="w-1 h-1 bg-amber-500 rounded-full" />
                     {item.title}
                   </h3>
                   <p className="text-slate-400 text-sm leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
