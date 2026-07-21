import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

export function TestimonialsSection() {
  const testimonials = [
    {
      quote: "WebBox Studio completely transformed our online presence. Our booking rates increased by 45% in the first month after launch. They are true professionals who understand design and conversion.",
      author: "Sarah Jenkins",
      role: "Founder, Aura Aesthetics",
      avatar: "SJ"
    },
    {
      quote: "As a premium dental clinic, we needed a website that conveyed trust and luxury. The team at WebBox delivered beyond our expectations. The attention to detail is remarkable.",
      author: "Dr. Michael Chen",
      role: "Lead Dentist, Lumière Dental",
      avatar: "MC"
    },
    {
      quote: "Working with them was the best investment we made this year. They didn't just build a website; they built a digital extension of our restaurant that captures our exact vibe.",
      author: "David Rossi",
      role: "Owner, The Reserve",
      avatar: "DR"
    },
    {
      quote: "The redesign of our corporate site was seamless. They understood our complex requirements and delivered a platform that our sales team actually loves using.",
      author: "Elena Rodriguez",
      role: "CMO, Nexus Tech",
      avatar: "ER"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const slideNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const slidePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      slideNext();
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 }
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.5 }
    })
  };

  // Calculate visible indices based on screen size (we'll just show 1 on mobile, 2 on tablet, 3 on desktop for simplicity but let's stick to a single active card focused or a grid if we want multiple, wait, Embla showed multiple. Since we removed Embla, let's just show one big card or a simple flex container that changes). 
  // Let's implement a clean single-item carousel for maximum impact, since it's easier and often looks more premium.

  return (
    <section className="py-32 relative bg-[#0B0B0B] overflow-hidden border-y border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/5 blur-[120px] rounded-[100%] pointer-events-none"></div>
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.div 
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8"
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <div className="max-w-2xl">
            <span className="inline-block py-1.5 px-4 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-medium tracking-widest uppercase mb-6 shadow-sm backdrop-blur-sm">
              Client Success
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Don't just take our word for it.
            </h2>
            <p className="text-white/60 text-lg">
              Here's what our clients have to say about the WebBox Studio experience and the results we deliver.
            </p>
          </div>
          
          <div className="flex gap-4">
            <button 
              onClick={slidePrev}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all duration-300 backdrop-blur-sm z-20"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={slideNext}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all duration-300 backdrop-blur-sm z-20"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full"
            >
              <div className="glass-card p-10 md:p-16 rounded-3xl flex flex-col border border-white/5 hover:border-white/10 hover:bg-white/[0.02] transition-all duration-500 group relative overflow-hidden text-center items-center">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-bl-full blur-3xl group-hover:bg-primary/10 transition-colors duration-500"></div>
                
                <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
                  <div className="flex gap-1 text-primary mb-8">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <p className="text-white/90 text-2xl md:text-3xl leading-relaxed mb-12 font-medium">
                    "{testimonials[currentIndex].quote}"
                  </p>
                </div>
                
                <div className="flex flex-col items-center gap-4 relative z-10 mt-8">
                  <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white font-semibold text-xl tracking-wider group-hover:border-primary/30 group-hover:bg-primary/10 transition-all duration-500">
                    {testimonials[currentIndex].avatar}
                  </div>
                  <div>
                    <h4 className="text-white font-medium text-lg group-hover:text-primary transition-colors duration-300">{testimonials[currentIndex].author}</h4>
                    <p className="text-white/40">{testimonials[currentIndex].role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="flex justify-center gap-3 mt-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`h-2 rounded-full transition-all duration-500 ${index === currentIndex ? 'bg-primary w-8' : 'bg-white/20 w-2 hover:bg-white/40'}`}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
