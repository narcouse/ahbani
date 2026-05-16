import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Rocket } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      id="main-nav"
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-12 py-5 border-b border-white/10 nav-blur flex items-center justify-between'
      )}
    >
      <div className="flex items-center gap-2 group">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 border-2 border-amber-500 rotate-45 flex items-center justify-center group-hover:bg-amber-500/10 transition-colors">
            <span className="-rotate-45 font-bold text-amber-500 text-xs">A</span>
          </div>
          <span className="text-xl font-bold tracking-tight uppercase text-white">
            Ahbani <span className="text-amber-500">LLC</span>
          </span>
        </Link>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-10 text-sm font-medium text-slate-300">
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={cn(
              "hover:text-amber-400 transition-all duration-200 relative group pb-1",
              location.pathname === link.path && "text-white border-b border-amber-500"
            )}
          >
            {link.name}
          </Link>
        ))}
        <Link
          to="/contact"
          className="bg-amber-500 hover:bg-amber-600 text-black px-6 py-2 rounded-sm font-bold transition-all ml-4 glow-accent"
        >
          Start Your Project
        </Link>
      </div>

      {/* Mobile Toggle */}
      <button
        className="md:hidden text-amber-500"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-xl md:hidden overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-lg font-medium text-navy-700 hover:text-navy-900 flex items-center justify-between group"
                >
                  {link.name}
                  <motion.span
                    initial={{ x: -10, opacity: 0 }}
                    whileHover={{ x: 0, opacity: 1 }}
                    className="text-gold-500"
                  >
                    →
                  </motion.span>
                </Link>
              ))}
              <Link
                to="/contact"
                className="mt-2 bg-navy-900 text-white text-center py-4 rounded-xl font-bold hover:bg-navy-800"
              >
                Start Your Project
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
