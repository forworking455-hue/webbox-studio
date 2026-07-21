import { motion } from 'framer-motion';
import { Monitor, Scissors, Stethoscope, Utensils, PenTool, Smartphone } from 'lucide-react';

export function ServicesSection() {
  const services = [
    {
      icon: <Monitor className="w-8 h-8" />,
      title: "Business Websites",
      description: "Corporate platforms that communicate authority, outline your services clearly, and capture high-quality leads."
    },
    {
      icon: <Stethoscope className="w-8 h-8" />,
      title: "Dental & Clinic Websites",
      description: "Trust-building digital spaces with integrated booking systems, patient portals, and service showcases."
    },
    {
      icon: <Scissors className="w-8 h-8" />,
      title: "Salon & Spa Websites",
      description: "Aesthetic, immersive experiences that reflect your physical space, complete with service menus and reservations."
    },
    {
      icon: <Utensils className="w-8 h-8" />,
      title: "Restaurant Websites",
      description: "Appetite-inducing designs featuring dynamic menus, online reservations, and location details."
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "High-Converting Landing Pages",
      description: "Laser-focused single pages designed specifically for ad campaigns, product launches, and lead generation."
    },
    {
      icon: <PenTool className="w-8 h-8" />,
      title: "Website Redesign",
      description: "Modernizing outdated websites to current standards of design, accessibility, and conversion optimization."
    }
  ];

  return (
    <section id="services" className="py-32 relative bg-[#0B0B0B] overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/5 blur-[150px] rounded-full pointer-events-none -translate-y-1/2 -translate-x-1/2"></div>
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            className="inline-block py-1.5 px-4 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-medium tracking-widest uppercase mb-6 shadow-sm backdrop-blur-sm"
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            Our Expertise
          </motion.span>
          <motion.h2 
            className="text-4xl md:text-6xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Specialized solutions for your industry.
          </motion.h2>
          <motion.p 
            className="text-white/60 text-lg md:text-xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            We don't build generic websites. We build specialized business tools designed to solve the unique challenges of your industry.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="glass-card relative overflow-hidden p-10 rounded-2xl group border border-white/5 hover:border-primary/30 hover:bg-white/[0.02] hover:shadow-[0_10px_40px_rgba(0,102,255,0.05)] transition-all duration-500 hover:-translate-y-2"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: index * 0.1, ease: "easeOut" }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -translate-y-full translate-x-full group-hover:translate-y-0 group-hover:translate-x-0 transition-transform duration-700 ease-out blur-2xl"></div>
              
              <div className="w-16 h-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 group-hover:text-primary group-hover:bg-primary/10 group-hover:border-primary/20 group-hover:scale-110 transition-all duration-500 mb-8 shadow-inner">
                {service.icon}
              </div>
              <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/70 transition-all duration-300">{service.title}</h3>
              <p className="text-white/60 leading-relaxed text-lg">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
