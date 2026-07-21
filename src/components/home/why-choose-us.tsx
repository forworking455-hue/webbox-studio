import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export function WhyChooseUsSection() {
  const reasons = [
    { title: "Modern Design", description: "Bespoke, trend-setting interfaces that captivate and convert." },
    { title: "Mobile Responsive", description: "Flawless experiences across all devices and screen sizes." },
    { title: "Fast Performance", description: "Optimized code and assets for lightning-fast load times." },
    { title: "SEO Friendly", description: "Built with technical SEO best practices to rank higher in search." },
    { title: "WhatsApp Integration", description: "Direct communication channels built right into your site." },
    { title: "Easy Maintenance", description: "Intuitive systems making content updates a breeze." }
  ];

  return (
    <section id="why-us" className="py-32 relative bg-[#080808]">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">
            The WebBox Advantage
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Why Choose Us?
          </h2>
          <p className="text-white/60 text-lg">
            We combine striking aesthetics with rigorous technical standards to deliver websites that actually perform.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              className="glass-card p-8 rounded-2xl border border-white/5 hover:border-primary/30 transition-colors"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <CheckCircle2 className="text-primary w-6 h-6 shrink-0" />
                <h3 className="text-xl font-semibold text-white">{reason.title}</h3>
              </div>
              <p className="text-white/60 leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
