import React from 'react';
import Hero from '@/components/home/Hero';
import AboutSnippet from '@/components/home/AboutSnippet';
import ServicesSnippet from '@/components/home/ServicesSnippet';
import ProcessSnippet from '@/components/home/ProcessSnippet';
import { PROJECTS, BLOGS } from '@/constants';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="w-full">
      <Hero />
      <AboutSnippet />
      <ServicesSnippet />
      
      {/* Portfolio Preview */}
      <section className="py-32 px-12 bg-slate-950 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/5 blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl space-y-4">
              <div className="flex items-center gap-3 text-amber-500 text-xs font-bold tracking-[0.3em] uppercase italic">
                <div className="h-[1px] w-8 bg-amber-500" /> Selected Works
              </div>
              <h2 className="text-4xl md:text-7xl font-display font-bold leading-tight serif">
                Case Studies of <br /> <span className="gold-gradient italic">Digital Excellence</span>
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="text-white border-b border-amber-500/30 pb-2 flex items-center gap-3 hover:border-amber-500 transition-all group font-bold tracking-widest uppercase text-xs italic"
            >
              Examine Our Work
              <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform text-amber-500" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {PROJECTS.slice(0, 2).map((project) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group relative h-[500px] rounded-sm overflow-hidden cursor-pointer border border-white/5 glow-accent"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-all duration-1000 grayscale group-hover:grayscale-0 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-90" />
                <div className="absolute bottom-0 left-0 right-0 p-12 translate-y-6 group-hover:translate-y-0 transition-all duration-500">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-amber-500 text-[10px] font-black uppercase tracking-[0.2em] border border-amber-500/30 px-3 py-1 rounded-sm">
                      {project.category}
                    </span>
                    <div className="h-[1px] flex-grow bg-white/10" />
                  </div>
                  <h3 className="text-4xl font-display font-bold mb-4 serif italic">{project.title}</h3>
                  <p className="text-slate-400 mb-8 line-clamp-1 italic max-w-sm">{project.description}</p>
                  <div className="flex items-center gap-4 text-amber-500 font-bold opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <span className="text-sm tracking-widest uppercase italic">{project.stats}</span>
                    <ArrowUpRight size={20} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ProcessSnippet />

      {/* Blog Preview */}
      <section className="py-32 px-12 bg-slate-950 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-24 space-y-6">
            <div className="text-amber-500 text-xs font-bold uppercase tracking-[0.3em] italic">Intelligence</div>
            <h2 className="text-4xl md:text-7xl font-display font-bold text-white serif italic">Insights & <span className="gold-gradient">Innovation</span></h2>
            <div className="w-20 h-[1px] bg-amber-500/50" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {BLOGS.map((blog) => (
              <motion.article
                key={blog.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="card-glass rounded-sm overflow-hidden hover:border-amber-500/30 transition-all duration-500 flex flex-col group border border-white/5"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover transition-all duration-700 grayscale group-hover:grayscale-0 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-6 left-6 bg-slate-900/90 backdrop-blur-md border border-white/10 text-amber-500 text-[10px] font-bold tracking-widest uppercase px-4 py-2 rounded-sm italic">
                    {blog.category}
                  </div>
                </div>
                <div className="p-10 flex flex-col justify-between flex-grow">
                  <div>
                    <div className="flex items-center gap-3 text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-6 italic">
                       <span>{blog.date}</span>
                       <div className="w-1 h-1 bg-amber-500 rounded-full" />
                       <span>{blog.author}</span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-6 group-hover:text-amber-500 transition-colors serif italic leading-tight">
                      {blog.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-8 italic line-clamp-2">
                      {blog.excerpt}
                    </p>
                  </div>
                  <Link
                    to={`/blog/${blog.id}`}
                    className="flex items-center gap-3 text-white font-bold text-xs tracking-widest uppercase group/link italic border-b border-white/5 pb-2 w-fit"
                  >
                    Read Narrative
                    <ArrowUpRight size={14} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform text-amber-500" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 px-12 bg-slate-950 relative overflow-hidden text-center border-t border-white/5">
        <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
          <div className="absolute top-[20%] left-[-10%] w-[600px] h-[600px] bg-amber-500 rounded-full blur-[150px]" />
          <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] bg-blue-900 rounded-full blur-[130px]" />
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10 space-y-10">
          <div className="flex items-center justify-center gap-4 text-amber-500 font-bold uppercase tracking-[0.4em] text-xs italic">
            <div className="h-[1px] w-12 bg-amber-500" /> Transformation <div className="h-[1px] w-12 bg-amber-500" />
          </div>
          <h2 className="text-5xl md:text-8xl font-display font-bold text-white serif italic leading-[1.1]">
            Ready to Build Your <br /> <span className="gold-gradient">Digital Legacy?</span>
          </h2>
          <p className="text-slate-400 text-2xl italic leading-relaxed max-w-2xl mx-auto">
            "AHBANI LLC is where creativity meets technical mastery. Let's make your brand unforgettable."
          </p>
          <div className="pt-10 flex flex-col sm:flex-row items-center justify-center gap-8">
             <Link
               to="/contact"
               className="w-full sm:w-auto bg-amber-500 text-black px-12 py-6 rounded-sm font-bold text-sm uppercase tracking-widest hover:bg-amber-600 transition-all shadow-[0_0_50px_rgba(245,158,11,0.2)]"
             >
               Start Your Project
             </Link>
             <Link
               to="/portfolio"
               className="w-full sm:w-auto px-12 py-6 rounded-sm font-bold text-sm uppercase tracking-widest border border-white/10 text-white hover:bg-white hover:text-black transition-all italic"
             >
               View Works
             </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
