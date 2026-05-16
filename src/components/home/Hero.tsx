import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center overflow-hidden bg-slate-950">
      {/* Background Blobs */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-amber-500 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-blue-900 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-7/12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-4 flex items-center gap-2 text-amber-500 font-semibold tracking-[0.2em] uppercase text-xs">
                <div className="h-[1px] w-8 bg-amber-500" /> Digital Excellence
              </div>
              <h1 className="text-6xl md:text-8xl font-display font-bold text-white leading-[1.1] mb-6 serif">
                Build Your <span className="gold-gradient italic">Digital Future</span> with AHBANI LLC
              </h1>
              <p className="text-lg md:text-xl text-slate-400 leading-relaxed mb-10 max-w-lg">
                We help businesses grow online through custom websites, smart digital marketing, and creative brand strategies tailored for high performance.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Link
                  to="/services"
                  className="w-full sm:w-auto bg-white text-black px-10 py-4 rounded-sm font-bold hover:bg-slate-200 transition-colors shadow-lg"
                >
                  Our Services
                </Link>
                <Link
                  to="/contact"
                  className="w-full sm:w-auto border border-white/20 px-10 py-4 rounded-sm font-bold text-white hover:bg-white/10 transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </motion.div>
          </div>

          <div className="lg:w-5/12 hidden lg:flex flex-col gap-4">
            {[
              { title: 'Web Development', desc: 'Custom responsive websites built for extreme performance.', active: true },
              { title: 'Digital Marketing', desc: 'Paid ads and growth campaigns for maximum engagement.', active: false },
              { title: 'SEO & Growth', desc: 'Strategic ranking improvements and conversion funnels.', active: false }
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className={cn(
                  "p-6 rounded-lg transition-all duration-300",
                  card.active ? "card-glass glow-accent" : "card-glass opacity-60 hover:opacity-100"
                )}
              >
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <span className={cn("w-2 h-2 rounded-full", card.active ? "bg-amber-500" : "bg-slate-400")} />
                  {card.title}
                </h3>
                <p className="text-sm text-slate-400">
                  {card.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function RocketIcon({ className }: { className?: string }) {
  return (
    <svg 
      className={className}
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-5c1.62-2.2 5-3 5-3" />
      <path d="M12 15v5s3.03-.55 5-2c2.2-1.62 3-5 3-5" />
    </svg>
  );
}
