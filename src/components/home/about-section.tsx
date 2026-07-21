import { motion } from 'framer-motion';
import { Target, Zap, Layout } from 'lucide-react';

export function AboutSection() {
  const features = [
    {
      icon: <Layout className="h-6 w-6 text-primary" />,
      title: "Bespoke Design",
      description: "We don't do templates. Every pixel is crafted specifically for your brand's unique identity and target audience."
    },
    {
      icon: <Zap className="h-6 w-6 text-primary" />,
      title: "Performance First",
      description: "Milliseconds matter. Our sites are engineered for lightning-fast load times and flawless mobile experiences."
    },
    {
      icon: <Target className="h-6 w-6 text-primary" />,
      title: "Conversion Focused",
      description: "Beautiful is not enough. We build intuitive user journeys designed to turn your visitors into paying customers."
    }
  ];

  return (
    <section id="about" className="py-32 relative bg-[#0B0B0B]">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              We engineer digital authority for premium brands.
            </h2>
            <p className="text-white/60 text-lg mb-8 leading-relaxed">
              Your website is your most valuable digital asset. It's the first impression, the pitch, and the closer. At WebBox Studio, we treat it with the exact precision it deserves.
            </p>
            <p className="text-white/60 text-lg mb-8 leading-relaxed">
              We partner with businesses that understand the value of standing out in a crowded market. Whether you're a high-end dental clinic, a luxury salon, or an exclusive restaurant, we build digital experiences that reflect the quality of your real-world service.
            </p>
            
            <div className="flex items-center gap-4">
              <div className="h-px bg-white/20 flex-1"></div>
              <span className="text-white/40 text-sm font-medium uppercase tracking-widest">Precision & Craft</span>
            </div>
          </motion.div>
          
          <motion.div
            className="grid gap-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {features.map((feature, index) => (
              <div key={index} className="glass-card p-8 rounded-2xl flex gap-6 hover:-translate-y-1 transition-transform duration-300">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-white/60 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
