import React from 'react';
import { motion } from 'motion/react';

export default function Privacy() {
  return (
    <div className="pt-20 bg-slate-950 min-h-screen text-white">
      <section className="py-24 px-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-amber-500 rounded-full blur-[120px]" />
        </div>
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="max-w-4xl mx-auto relative z-10"
        >
          <div className="text-amber-500 text-xs font-bold uppercase tracking-[0.3em] mb-4 italic">Compliance</div>
          <h1 className="text-5xl md:text-7xl font-display font-bold serif italic">Privacy Policy</h1>
          <p className="text-slate-500 mt-6 italic font-medium">Effective Date: May 12, 2026</p>
        </motion.div>
      </section>

      <section className="py-24 px-12">
        <div className="max-w-3xl mx-auto">
          <div className="prose prose-invert max-w-none text-slate-400 leading-relaxed space-y-16">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white serif italic underline decoration-amber-500/50 underline-offset-8">1. Information We Collect</h2>
              <p className="italic">At AHBANI LLC, we collect information that you provide directly to us through our contact forms, newsletter sign-ups, and service inquiries. This may include your name, email address, phone number, and details about your business and project needs.</p>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white serif italic underline decoration-amber-500/50 underline-offset-8">2. How We Use Your Data</h2>
              <p className="italic">We use the collected data to provide and improve our services, respond to your inquiries, send you technical notices and support messages, and communicate with you about products, services, and events offered by AHBANI LLC.</p>
            </div>

            <div className="space-y-6">
               <h2 className="text-2xl font-bold text-white serif italic underline decoration-amber-500/50 underline-offset-8">3. Cookies & Analytics</h2>
               <p className="italic">We use cookies and similar tracking technologies to analyze trends, administer the website, and track users' movements around the website. We use tools like Google Analytics to help us understand how our visitors interact with our site.</p>
            </div>

            <div className="space-y-6">
               <h2 className="text-2xl font-bold text-white serif italic underline decoration-amber-500/50 underline-offset-8">4. Data Protection</h2>
               <p className="italic">We implement security measures designed to protect your information from unauthorized access, loss, or disclosure. However, no method of transmission over the Internet or method of electronic storage is 100% secure.</p>
            </div>

            <div className="group space-y-6 card-glass p-8 rounded-sm border border-white/5 glow-accent mt-12">
               <h2 className="text-xl font-bold text-amber-500 serif italic">5. Contact Information</h2>
               <p className="italic text-slate-400">AHBANI LLC<br/>127 N HIGGINS AVE, STE 307D #2493<br/>MISSOULA, MT 59802<br/>Email: <span className="text-white">privacy@ahbanillc.com</span></p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
