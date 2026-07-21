import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import heroBg from '@/assets/hero-bg-v2.png';

function AnimatedCounter({ end, suffix = "", duration = 2 }: { end: number, suffix?: string, duration?: number }) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let startTime: number;
    let animationFrame: number;
    
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      // easeOutExpo
      const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(end * easeOut));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };
    
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);
  
  return <>{count}{suffix}</>;
}

export function HeroSection() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section 
      id="home" 
      className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden"
    >
      {/* Background with overlay */}
      <motion.div className="absolute inset-0 z-0" style={{ y: y1 }}>
        <img 
          src={heroBg} 
          alt="Luxury workspace background" 
          className="w-full h-full object-cover object-center"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.45)' }}></div>
        {/* Bottom fade to blend into next section */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#080808] to-transparent"></div>
      </motion.div>
      
      {/* Ambient glows */}
      <motion.div 
        className="blue-glow top-[20%] left-[10%] opacity-50"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3] 
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="blue-glow bottom-[10%] right-[20%] opacity-40"
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.5, 0.2] 
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-white/5 border border-primary/20 text-primary text-sm font-medium tracking-wide mb-8 shadow-[0_0_15px_rgba(0,102,255,0.2)] backdrop-blur-md">
              Premium Web Design Agency
            </span>
          </motion.div>
          
          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.1] mb-8"
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          >
            Websites That <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-primary/80 to-white/40 animate-gradient-x bg-[length:200%_auto]">Grow Businesses.</span>
          </motion.h1>
          
          <motion.p 
            className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            We build modern, fast, and high-converting digital experiences for clinics, salons, restaurants, and growing brands that refuse to settle for templates.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          >
            <Button size="lg" variant="premium" className="w-full sm:w-auto text-lg group" asChild>
              <a href="#contact">
                Get Free Demo
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg border-white/10 bg-white/5 backdrop-blur-sm text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300 group shadow-[0_0_15px_rgba(255,255,255,0.05)]" asChild>
              <a href="#portfolio">
                <Play className="mr-2 h-4 w-4 group-hover:text-primary group-hover:scale-110 transition-all" />
                View Portfolio
              </a>
            </Button>
          </motion.div>
          
          <motion.div 
            className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-4 border-t border-white/5 pt-10 relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
            <div className="flex flex-col items-center justify-center relative group cursor-default">
              <span className="text-4xl md:text-5xl font-bold text-white mb-2 group-hover:text-primary transition-colors duration-500">
                <AnimatedCounter end={20} suffix="+" />
              </span>
              <span className="text-white/50 text-sm tracking-widest uppercase font-medium group-hover:text-white/80 transition-colors duration-500">Demo Websites</span>
              <div className="hidden sm:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-12 bg-white/10"></div>
            </div>
            <div className="flex flex-col items-center justify-center relative group cursor-default">
              <span className="text-4xl md:text-5xl font-bold text-white mb-2 group-hover:text-primary transition-colors duration-500">
                <AnimatedCounter end={100} suffix="%" />
              </span>
              <span className="text-white/50 text-sm tracking-widest uppercase font-medium group-hover:text-white/80 transition-colors duration-500">Mobile Friendly</span>
              <div className="hidden sm:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-12 bg-white/10"></div>
            </div>
            <div className="flex flex-col items-center justify-center group cursor-default">
              <span className="text-4xl md:text-5xl font-bold text-white mb-2 group-hover:text-primary transition-colors duration-500">
                <AnimatedCounter end={24} suffix="/7" />
              </span>
              <span className="text-white/50 text-sm tracking-widest uppercase font-medium group-hover:text-white/80 transition-colors duration-500">Support</span>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ opacity }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-white/30 text-xs tracking-[0.2em] uppercase">Scroll</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }} 
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-8 h-12 border border-white/20 rounded-full flex justify-center pt-2 backdrop-blur-sm"
        >
          <div className="w-1 h-2 bg-primary rounded-full"></div>
        </motion.div>
      </motion.div>
    </section>
  );
}
