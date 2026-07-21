import { Button } from '@/components/ui/button';
import { Instagram, Linkedin, Twitter, ArrowUpRight, ArrowUp } from 'lucide-react';
import webboxNewLogo from '@/assets/webbox-new-logo.png';
import { motion } from 'framer-motion';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-20 pb-10 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <img src={webboxNewLogo} alt="WebBox Studio" className="h-10 w-auto object-contain mb-6 hover:opacity-80 transition-opacity" />
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Websites That Grow Businesses. We design and build high-end, conversion-focused digital experiences for brands that demand the best.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/webboxstudio" target="_blank" rel="noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:text-primary hover:bg-primary/10 border border-transparent hover:border-primary/20 transition-all duration-300 hover:scale-110">
                <Instagram size={18} />
              </a>
              <a href="https://linkedin.com/company/webboxstudio" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:text-primary hover:bg-primary/10 border border-transparent hover:border-primary/20 transition-all duration-300 hover:scale-110">
                <Linkedin size={18} />
              </a>
              <a href="https://twitter.com/webboxstudio" target="_blank" rel="noreferrer" aria-label="Twitter" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:text-primary hover:bg-primary/10 border border-transparent hover:border-primary/20 transition-all duration-300 hover:scale-110">
                <Twitter size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6 text-lg">Services</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-white/60 hover:text-primary hover:translate-x-1 inline-block transition-all duration-300 text-sm">Business Websites</a></li>
              <li><a href="#services" className="text-white/60 hover:text-primary hover:translate-x-1 inline-block transition-all duration-300 text-sm">Dental Clinic Websites</a></li>
              <li><a href="#services" className="text-white/60 hover:text-primary hover:translate-x-1 inline-block transition-all duration-300 text-sm">Salon & Spa Websites</a></li>
              <li><a href="#services" className="text-white/60 hover:text-primary hover:translate-x-1 inline-block transition-all duration-300 text-sm">Restaurant Websites</a></li>
              <li><a href="#services" className="text-white/60 hover:text-primary hover:translate-x-1 inline-block transition-all duration-300 text-sm">High-Converting Landing Pages</a></li>
              <li><a href="#services" className="text-white/60 hover:text-primary hover:translate-x-1 inline-block transition-all duration-300 text-sm">Website Redesign</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6 text-lg">Company</h4>
            <ul className="space-y-3">
              <li><a href="#about" className="text-white/60 hover:text-white hover:translate-x-1 inline-block transition-all duration-300 text-sm">About Us</a></li>
              <li><a href="#portfolio" className="text-white/60 hover:text-white hover:translate-x-1 inline-block transition-all duration-300 text-sm">Our Work</a></li>
              <li><a href="#process" className="text-white/60 hover:text-white hover:translate-x-1 inline-block transition-all duration-300 text-sm">The Process</a></li>
              <li><a href="#faq" className="text-white/60 hover:text-white hover:translate-x-1 inline-block transition-all duration-300 text-sm">FAQ</a></li>
              <li><a href="#contact" className="text-white/60 hover:text-white hover:translate-x-1 inline-block transition-all duration-300 text-sm">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6 text-lg">Contact</h4>
            <div className="space-y-4 mb-6">
              <a href="tel:7349391605" className="text-white/60 hover:text-white transition-colors text-sm block">7349391605</a>
              <a href="mailto:hello@webboxstudio.com" className="text-white/60 hover:text-white transition-colors text-sm block">hello@webboxstudio.com</a>
            </div>
            <Button variant="premium" className="w-full flex justify-between items-center group" asChild>
              <a href="#contact">
                Start a Project
                <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </Button>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 relative">
          <p className="text-white/40 text-sm order-2 md:order-1">
            © {currentYear} WebBox Studio. All rights reserved.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="order-1 md:absolute md:left-1/2 md:-translate-x-1/2 w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300 group"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          </button>
          
          <div className="flex gap-6 text-sm order-3">
            <a href="#contact" className="text-white/40 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#contact" className="text-white/40 hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
