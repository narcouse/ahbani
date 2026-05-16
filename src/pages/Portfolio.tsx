import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '@/constants';
import { ArrowUpRight, Search, Filter } from 'lucide-react';

const categories = ['All', 'Websites', 'Marketing', 'Branding', 'SEO', 'Content'];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <div className="pt-20 bg-slate-950 min-h-screen">
      {/* Header */}
      <section className="py-24 px-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-amber-500 rounded-full blur-[120px]" />
        </div>
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="max-w-4xl mx-auto relative z-10"
        >
          <div className="flex items-center justify-center gap-2 text-amber-500 font-semibold tracking-[0.2em] uppercase text-xs mb-4">
            <div className="h-[1px] w-8 bg-amber-500" /> Portfolio
          </div>
          <h1 className="text-5xl md:text-8xl font-display font-bold text-white mb-8 leading-tight serif">
            Impact <span className="gold-gradient italic">Visualized</span>
          </h1>
          <div className="flex flex-wrap justify-center gap-3 mt-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-3 rounded-sm text-xs font-bold uppercase tracking-widest transition-all duration-300 border ${
                  activeCategory === cat 
                  ? 'bg-white text-black border-white shadow-lg' 
                  : 'bg-white/5 text-white border-white/10 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Grid */}
      <section className="py-24 px-12 pb-40">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="group relative h-[450px] rounded-lg overflow-hidden border border-white/5 transition-all duration-500"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-slate-950/90 translate-y-full group-hover:translate-y-0 transition-transform duration-500 p-10 flex flex-col justify-end">
                    <span className="text-amber-500 text-xs font-bold uppercase tracking-widest mb-4 block">
                      {project.category}
                    </span>
                    <h3 className="text-3xl font-display font-bold text-white mb-4">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-8">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-col gap-1">
                       <span className="text-amber-400 font-bold text-4xl mb-1 tracking-tighter">{project.stats}</span>
                       <span className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">Validated Result</span>
                    </div>

                    <button className="absolute top-8 right-8 w-12 h-12 border border-amber-500/50 rounded-full flex items-center justify-center text-amber-500 transform -translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 bg-amber-500/10">
                      <ArrowUpRight size={20} />
                    </button>
                  </div>

                  {/* Initial Label (Visible before hover) */}
                  <div className="absolute bottom-4 left-4 right-4 p-5 card-glass rounded-lg group-hover:translate-y-10 group-hover:opacity-0 transition-all duration-500">
                     <p className="text-amber-500 text-[10px] font-bold uppercase tracking-widest mb-1">{project.category}</p>
                     <h4 className="text-white font-display font-bold text-lg">{project.title}</h4>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          
          {filteredProjects.length === 0 && (
             <div className="text-center py-40">
                <p className="text-slate-500 text-lg italic">No projects found in this category yet.</p>
             </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-12 border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-amber-500 rounded-full blur-[100px]" />
        </div>
        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white serif">Ready to be our next <span className="gold-gradient italic">Success Story?</span></h2>
          <div className="pt-4">
            <button className="bg-amber-500 hover:bg-amber-600 text-black px-12 py-5 rounded-sm font-bold text-lg glow-accent transition-all">
              Launch Your Project
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
