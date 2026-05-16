import React from 'react';
import { motion } from 'motion/react';
import { BLOGS } from '@/constants';
import { Search, Calendar, User, ArrowRight, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Blog() {
  return (
    <div className="pt-20 bg-slate-950 min-h-screen">
      {/* Header */}
      <section className="py-24 px-12 text-center relative overflow-hidden text-white">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-amber-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-blue-900 rounded-full blur-[100px]" />
        </div>
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="max-w-4xl mx-auto relative z-10"
        >
          <div className="flex items-center justify-center gap-2 text-amber-500 font-semibold tracking-[0.2em] uppercase text-xs mb-4">
            <div className="h-[1px] w-8 bg-amber-500" /> Knowledge Base
          </div>
          <h1 className="text-5xl md:text-8xl font-display font-bold mb-8 leading-tight serif">
            Insights & <span className="gold-gradient italic">Strategies</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-2xl mx-auto italic">
            Stay ahead with the latest trends in web development, marketing, and business growth.
          </p>

          <div className="max-w-lg mx-auto mt-12 relative group">
             <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-amber-500 group-hover:scale-110 transition-transform" size={20} />
             <input
               type="text"
               placeholder="Search articles..."
               className="w-full bg-white/5 border border-white/10 rounded-sm py-5 pl-14 pr-8 text-white focus:outline-none focus:border-amber-500 transition-all font-sans"
             />
          </div>
        </motion.div>
      </section>

      {/* Blog Feed */}
      <section className="py-24 px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-20">
            {/* Main Content */}
            <div className="lg:w-2/3 space-y-24">
              {BLOGS.map((blog, i) => (
                <motion.article
                   key={blog.id}
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: i * 0.1 }}
                   className="group space-y-8"
                >
                  <div className="aspect-video rounded-lg overflow-hidden relative border border-white/5 shadow-2xl">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-6 left-6 bg-amber-500 text-black text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-sm shadow-xl">
                      {blog.category}
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                     <div className="flex items-center gap-8 text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">
                        <span className="flex items-center gap-3">
                           <div className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                           {blog.date}
                        </span>
                        <span className="flex items-center gap-3">
                           <div className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                           {blog.author}
                        </span>
                     </div>
                     <h2 className="text-3xl md:text-5xl font-display font-bold text-white group-hover:text-amber-500 transition-colors duration-300 serif">
                        {blog.title}
                     </h2>
                     <p className="text-slate-400 text-lg leading-relaxed max-w-2xl">
                        {blog.excerpt}
                     </p>
                     <Link
                       to={`/blog/${blog.id}`}
                       className="inline-flex items-center gap-4 text-white font-bold uppercase text-xs tracking-[0.2em] pt-6 group/btn border-b border-white/10 pb-2 hover:border-amber-500 transition-all"
                     >
                        Full Article
                        <ArrowRight size={16} className="group-hover/btn:translate-x-2 transition-transform text-amber-500" />
                     </Link>
                  </div>
                </motion.article>
              ))}
            </div>

            {/* Sidebar */}
            <aside className="lg:w-1/3 space-y-16">
               {/* Categories */}
               <div className="space-y-8">
                  <h3 className="text-lg font-bold text-white uppercase tracking-widest flex items-center gap-4">
                    <div className="h-[1px] w-8 bg-amber-500" /> Categories
                  </h3>
                  <ul className="space-y-5">
                    {['Strategic Growth', 'Marketing Trends', 'Development Tips', 'Case Studies', 'AI & Business'].map(item => (
                       <li key={item} className="flex items-center justify-between group cursor-pointer border-b border-white/5 pb-4">
                          <span className="text-slate-400 group-hover:text-white transition-colors text-sm font-medium">{item}</span>
                          <span className="text-[10px] font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-sm group-hover:bg-amber-500 group-hover:text-black transition-all">12</span>
                       </li>
                    ))}
                  </ul>
               </div>

               {/* Tags */}
               <div className="card-glass p-8 rounded-lg space-y-8">
                  <h3 className="text-sm font-bold text-white uppercase tracking-widest">Trending Tags</h3>
                  <div className="flex flex-wrap gap-2 text-[10px] font-bold uppercase tracking-widest">
                     {['#SEO', '#WebDesign', '#MarketingStrategy', '#React', '#AgencyLife'].map(tag => (
                        <span key={tag} className="px-4 py-2 border border-white/10 text-slate-400 hover:border-amber-500 hover:text-white cursor-pointer transition-all bg-white/5">
                           {tag}
                        </span>
                     ))}
                  </div>
               </div>

               {/* Newsletter placeholder */}
               <div className="p-10 rounded-lg bg-amber-500 space-y-6 glow-accent">
                  <div className="w-12 h-12 bg-black flex items-center justify-center rounded-sm">
                    <Tag className="text-amber-500 w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-black leading-tight italic serif">Stay ahead of the <span className="underline">Curve</span></h3>
                  <p className="text-black/80 text-sm font-medium">Weekly digital dominance tips directly to your inbox.</p>
                  <div className="space-y-3">
                    <input
                      type="email"
                      placeholder="Your Email"
                      className="w-full bg-white/20 border border-black/10 rounded-sm py-4 px-6 text-black placeholder:text-black/40 text-sm focus:outline-none focus:bg-white"
                    />
                    <button className="w-full bg-black text-white py-4 rounded-sm font-bold text-sm tracking-widest uppercase hover:opacity-90 transition-all">Join Us</button>
                  </div>
               </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
