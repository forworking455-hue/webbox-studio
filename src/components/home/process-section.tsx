import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const steps = [
    {
      number: "01",
      title: "Discovery & Strategy",
      description: "We don't guess. We start by understanding your business, your competitors, and your ideal customers to formulate a winning strategy."
    },
    {
      number: "02",
      title: "UI/UX Design",
      description: "Our design team crafts a bespoke visual identity and intuitive user journey, presented as high-fidelity interactive prototypes."
    },
    {
      number: "03",
      title: "Development",
      description: "We translate the design into clean, performant, and responsive code using the latest modern web technologies."
    },
    {
      number: "04",
      title: "Launch & Scale",
      description: "After rigorous testing, we launch your site. But we don't stop there. We ensure it's optimized for search engines and ready to convert."
    }
  ];

  return (
    <section id="process" className="py-32 relative bg-[#080808]" ref={containerRef}>
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          <motion.div 
            className="lg:col-span-5 lg:sticky lg:top-32 h-fit"
            initial={{ opacity: 0, x: -30, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-medium tracking-widest uppercase mb-6 shadow-sm backdrop-blur-sm">
              Our Methodology
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              A transparent, predictable process.
            </h2>
            <p className="text-white/60 text-lg mb-8 leading-relaxed">
              We've refined our workflow to eliminate surprises. From the first kickoff call to the final launch day, you'll know exactly where we are and what comes next.
            </p>
            
            {/* Animated decorative graphic */}
            <div className="hidden lg:block w-full h-[300px] rounded-2xl glass-card border border-white/5 mt-12 relative overflow-hidden group">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,102,255,0.15),transparent_70%)] opacity-50 group-hover:opacity-100 transition-opacity duration-700"></div>
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-40 h-40">
                  <motion.div 
                    className="absolute inset-0 rounded-full border border-primary/20"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.div 
                    className="absolute inset-4 rounded-full border border-primary/40 border-t-primary"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.div 
                    className="absolute inset-8 rounded-full border border-primary/10 border-b-primary/60"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-primary/20 backdrop-blur-md border border-primary/50 shadow-[0_0_20px_rgba(0,102,255,0.4)]"></div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          
          <div className="lg:col-span-7 relative">
            {/* Scroll Progress Timeline Line */}
            <div className="absolute left-[15px] md:left-[31px] top-10 bottom-10 w-px bg-white/5 overflow-hidden">
              <motion.div 
                className="absolute top-0 left-0 w-full bg-gradient-to-b from-primary via-primary/50 to-transparent origin-top"
                style={{ scaleY }}
              />
            </div>
            
            <div className="space-y-12 relative z-10">
              {steps.map((step, index) => (
                <motion.div 
                  key={index}
                  className="relative pl-12 md:pl-20 group"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  {/* Timeline Dot */}
                  <motion.div 
                    className="absolute left-0 md:left-4 top-6 w-8 h-8 rounded-full bg-[#0B0B0B] border-2 border-white/20 group-hover:border-primary flex items-center justify-center transition-colors duration-300 z-10 shadow-[0_0_10px_rgba(0,0,0,0.5)]"
                    whileInView={{ scale: [0, 1.2, 1], borderColor: ['rgba(255,255,255,0.2)', 'rgba(0,102,255,1)', 'rgba(0,102,255,0.5)'] }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                  >
                    <div className="w-2 h-2 rounded-full bg-transparent group-hover:bg-primary group-hover:shadow-[0_0_10px_rgba(0,102,255,0.8)] transition-all duration-300"></div>
                  </motion.div>
                  
                  <div className="glass-card p-8 md:p-10 rounded-2xl hover:bg-white/[0.03] hover:border-primary/20 transition-all duration-500 hover:-translate-y-1">
                    <span className="text-primary font-mono text-5xl font-bold opacity-10 absolute right-8 top-8 select-none pointer-events-none transition-opacity duration-300 group-hover:opacity-20">{step.number}</span>
                    <span className="text-primary font-mono text-xl font-bold mb-4 block group-hover:translate-x-2 transition-transform duration-300">{step.number}</span>
                    <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/70 transition-all duration-300">{step.title}</h3>
                    <p className="text-white/60 leading-relaxed text-lg">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
