import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Mail, MapPin, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="z-50 bg-black/40 border-t border-white/5 px-12 py-8 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="text-xs text-slate-500 uppercase tracking-[0.1em]">
        &copy; {currentYear} AHBANI LLC. All rights reserved.
      </div>

      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="text-[10px] uppercase font-bold text-slate-400 text-center md:text-left">
          <span className="text-amber-500">Office:</span> 127 N HIGGINS AVE, STE 307D #2493, MISSOULA, MT 59802
        </div>
        
        <div className="flex gap-4">
          {['LI', 'TW', 'FB', 'IG'].map((social) => (
            <a
              key={social}
              href="#"
              className="w-8 h-8 border border-white/20 flex items-center justify-center text-[10px] rounded hover:border-amber-500 hover:text-amber-500 transition-colors bg-white/5"
            >
              {social}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
