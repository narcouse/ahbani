import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Phone, Send, Facebook, Twitter, Instagram, Linkedin, Clock, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const { error: submitError } = await supabase
        .from('contact_messages')
        .insert([
          {
            full_name: formData.name,
            email: formData.email,
            message: formData.message,
            phone: null,
            company: null,
            service_needed: 'General Inquiry',
            budget: null,
            status: 'new'
          }
        ]);

      if (submitError) {
        console.error('Supabase insert error:', submitError);
        throw submitError;
      }

      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      console.error('Submission error details:', err);
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-20 bg-slate-950 min-h-screen text-white">
      {/* Header */}
      <section className="py-24 px-12 text-center relative overflow-hidden">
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
            <div className="h-[1px] w-8 bg-amber-500" /> Get In Touch
          </div>
          <h1 className="text-5xl md:text-8xl font-display font-bold mb-8 leading-tight serif">
            Let's Start Your <span className="gold-gradient italic">Project</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-2xl mx-auto italic">
            Ready to scale your digital presence? We're here to help you turn your vision into a reality.
          </p>
        </motion.div>
      </section>

      {/* Contact Content */}
      <section className="py-24 px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Info */}
            <div className="space-y-12">
              <div className="space-y-6">
                 <h2 className="text-3xl font-display font-bold serif italic underline decoration-amber-500/50 underline-offset-8 decoration-2 text-white">Our Contact Information</h2>
                 <p className="text-slate-400 max-w-md text-lg italic">Whether you have a specific project in mind or just want to explore the possibilities, we're ready to listen.</p>
              </div>

              <div className="space-y-10">
                 {[
                   { icon: <MapPin className="text-amber-500" />, title: 'Visit Us', detail: '127 N HIGGINS AVE, STE 307D #2493, MISSOULA, MT 59802' },
                   { icon: <Mail className="text-amber-500" />, title: 'Email Us', detail: 'contact@ahbanillc.com' },
                   { icon: <Phone className="text-amber-500" />, title: 'Call Us', detail: '+1 (406) 555-0123' }
                 ].map((item, i) => (
                   <motion.div
                     key={i}
                     initial={{ opacity: 0, x: -20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     className="flex group gap-6"
                   >
                     <div className="w-14 h-14 bg-white/5 border border-white/10 flex items-center justify-center rounded-sm group-hover:border-amber-500 transition-all font-bold">
                        {item.icon}
                     </div>
                     <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-amber-500 mb-1">{item.title}</h4>
                        <p className="text-white text-lg font-medium max-w-[250px] leading-tight serif">{item.detail}</p>
                     </div>
                   </motion.div>
                 ))}
              </div>

              <div className="pt-8 border-t border-white/5">
                <div className="flex gap-4">
                  {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="w-10 h-10 border border-white/10 rounded-sm flex items-center justify-center text-slate-500 hover:border-amber-500 hover:text-amber-500 transition-all"
                    >
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="card-glass p-12 rounded-lg glow-accent relative overflow-hidden"
            >
              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-20 space-y-6"
                >
                  <div className="w-20 h-20 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto text-amber-500">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="text-2xl font-display font-bold italic">Thank you!</h3>
                  <p className="text-slate-400 italic">
                    Thank you for contacting AHBANI LLC. Your message has been received successfully.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-amber-500 font-bold uppercase tracking-widest text-xs hover:underline decoration-2 underline-offset-4"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form className="space-y-8 relative z-10" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                     <div className="space-y-3">
                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-500">Full Name</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Name"
                          className="w-full bg-white/5 border border-white/10 rounded-sm py-4 px-6 text-white focus:outline-none focus:border-amber-500 transition-all font-sans"
                        />
                     </div>
                     <div className="space-y-3">
                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-500">Email Address</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="Email"
                          className="w-full bg-white/5 border border-white/10 rounded-sm py-4 px-6 text-white focus:outline-none focus:border-amber-500 transition-all font-sans"
                        />
                     </div>
                  </div>

                  <div className="space-y-3">
                     <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-500">How can we help?</label>
                     <textarea
                       rows={4}
                       required
                       value={formData.message}
                       onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                       placeholder="Your Vision..."
                       className="w-full bg-white/5 border border-white/10 rounded-sm py-4 px-6 text-white focus:outline-none focus:border-amber-500 transition-all font-sans resize-none"
                     ></textarea>
                  </div>

                  {error && (
                    <motion.div 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-red-500/10 border border-red-500/20 p-4 rounded-sm flex items-center gap-3 text-red-500 text-sm"
                    >
                      <AlertCircle size={18} />
                      <p>{error}</p>
                    </motion.div>
                  )}

                  <button 
                    type="submit"
                    disabled={loading}
                    className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-amber-500/50 disabled:cursor-not-allowed text-black py-5 rounded-sm font-bold text-sm tracking-widest uppercase shadow-2xl transition-all flex items-center justify-center gap-3 group"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[400px] w-full border-t border-white/5 relative grayscale hover:grayscale-0 transition-opacity duration-1000">
         <iframe 
            width="100%" 
            height="100%" 
            src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=127%20N%20HIGGINS%20AVE,%20MISSOULA,%20MT%2059802+(AHBANI%20LLC)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
            className="w-full h-full opacity-40 contrast-125"
            title="Location"
         ></iframe>
         <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.8)]" />
      </section>
    </div>
  );
}
