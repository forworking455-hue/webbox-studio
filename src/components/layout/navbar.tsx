import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import webboxNewLogo from '@/assets/webbox-new-logo.png';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Basic scroll spy for active item
      const sections = ['home', 'about', 'portfolio', 'services', 'process', 'contact'];
      let current = '';
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && window.scrollY >= element.offsetTop - 200) {
          current = section;
        }
      }
      setActiveItem(current);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Portfolio', href: '#portfolio', id: 'portfolio' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Process', href: '#process', id: 'process' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <motion.header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass py-3 border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]' : 'bg-transparent py-6'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        <Link href="/">
          <div className="flex items-center cursor-pointer group">
            <img
              src={webboxNewLogo}
              alt="WebBox Studio"
              className="h-10 md:h-12 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
              style={{ maxWidth: '200px' }}
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6 text-sm font-medium text-white/80">
            {navLinks.map((link) => (
              <li key={link.name} className="relative">
                <a 
                  href={link.href} 
                  className={`hover:text-white transition-colors tracking-wide py-2 px-1 relative ${activeItem === link.id ? 'text-white' : ''}`}
                >
                  {link.name}
                  {activeItem === link.id && (
                    <motion.div 
                      layoutId="activeNav" 
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-full shadow-[0_0_8px_rgba(0,102,255,0.8)]" 
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
          <Button variant="premium" size={scrolled ? "sm" : "default"} className="transition-all duration-300" asChild>
            <a href="#contact">Get Free Demo</a>
          </Button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white relative z-50 w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            className="md:hidden glass absolute top-full left-0 w-full border-t border-white/10 p-6 flex flex-col gap-4 shadow-2xl backdrop-blur-xl"
            initial={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link, i) => (
              <motion.a 
                key={link.name}
                href={link.href} 
                className={`text-lg font-medium py-3 px-4 rounded-lg transition-colors ${activeItem === link.id ? 'bg-primary/20 text-white border border-primary/30' : 'text-white/80 hover:text-white hover:bg-white/5 border border-transparent'}`}
                onClick={() => setMobileMenuOpen(false)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                {link.name}
              </motion.a>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Button variant="premium" size="lg" className="mt-4 w-full" asChild>
                <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Get Free Demo</a>
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
