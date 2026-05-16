import React from 'react';
import { motion } from 'motion/react';

export default function Terms() {
  return (
    <div className="pt-20 bg-slate-950 min-h-screen text-white">
      <section className="py-24 px-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-amber-500 rounded-full blur-[120px]" />
        </div>
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="max-w-4xl mx-auto relative z-10"
        >
          <div className="text-amber-500 text-xs font-bold uppercase tracking-[0.3em] mb-4 italic">Legal</div>
          <h1 className="text-5xl md:text-7xl font-display font-bold serif italic">Terms of Service</h1>
          <p className="text-slate-500 mt-6 italic font-medium">Last Updated: May 12, 2026</p>
        </motion.div>
      </section>

      <section className="py-24 px-12">
        <div className="max-w-3xl mx-auto">
          <div className="prose prose-invert max-w-none text-slate-400 leading-relaxed space-y-16">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white serif italic underline decoration-amber-500/50 underline-offset-8">1. Agreement to Terms</h2>
              <p className="italic">By accessing or using the website of AHBANI LLC, you agree to be bound by these Terms of Service and all applicable laws and regulations.</p>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white serif italic underline decoration-amber-500/50 underline-offset-8">2. Intellectual Property</h2>
              <p className="italic">The content, features, and functionality of this website, including but not limited to text, graphics, logos, and code, are the exclusive property of AHBANI LLC and are protected by international copyright, trademark, and other intellectual property laws.</p>
            </div>

            <div className="space-y-6">
               <h2 className="text-2xl font-bold text-white serif italic underline decoration-amber-500/50 underline-offset-8">3. Agency Services</h2>
               <p className="italic">All services provided by AHBANI LLC are subject to separate service agreements or project contracts. These terms outline the general usage of our website and do not supersede specific client service agreements.</p>
            </div>

            <div className="space-y-6">
               <h2 className="text-2xl font-bold text-white serif italic underline decoration-amber-500/50 underline-offset-8">4. Limitation of Liability</h2>
               <p className="italic">In no event shall AHBANI LLC be liable for any indirect, incidental, special, consequential, or punitive damages arising out of your access to or use of the website.</p>
            </div>

            <div className="space-y-6">
               <h2 className="text-2xl font-bold text-white serif italic underline decoration-amber-500/50 underline-offset-8">5. Governing Law</h2>
               <p className="italic">These terms shall be governed by and construed in accordance with the laws of the State of Montana, without regard to its conflict of law provisions.</p>
            </div>

            <div className="group space-y-6 card-glass p-8 rounded-sm border border-white/5 glow-accent mt-12">
               <h2 className="text-xl font-bold text-amber-500 serif italic">6. Contact Us</h2>
               <p className="italic text-slate-400">Questions about the Terms of Service should be sent to <span className="text-white">legal@ahbanillc.com</span>.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
