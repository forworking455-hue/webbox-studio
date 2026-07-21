import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

import imgDental from '@/assets/portfolio-dental.png';
import imgSalon from '@/assets/portfolio-salon.png';
import imgRestaurant from '@/assets/portfolio-restaurant.png';
import imgBrand from '@/assets/portfolio-brand.png';
import imgLuxuryDental from '@/assets/portfolio-luxury-dental.png';
import imgLuxurySalon from '@/assets/portfolio-luxury-salon.png';
import imgModernGym from '@/assets/portfolio-modern-gym.png';

export function PortfolioSection() {
  const projects = [
    {
      name: "Luxury Dental Studio",
      category: "Healthcare / Premium Clinic",
      image: imgLuxuryDental,
      color: "from-primary/30 to-transparent",
      demoLink: "https://luxury-dental-studio--vijayrathod45.replit.app"
    },
    {
      name: "Oak & Iron",
      category: "E-Commerce / Lifestyle",
      image: imgBrand,
      color: "from-primary/20 to-transparent",
      demoLink: "#"
    },
    {
      name: "Luxury Salon Website",
      category: "Beauty & Salon",
      image: imgLuxurySalon,
      color: "from-primary/20 to-transparent",
      demoLink: "https://soft-selkie-7752da.netlify.app/#bridal"
    },
    {
      name: "Modern Gym Website",
      category: "Fitness",
      image: imgModernGym,
      color: "from-primary/20 to-transparent",
      demoLink: "https://stirring-donut-1bd51a.netlify.app/"
    }
  ];

  return (
    <section id="portfolio" className="py-32 relative bg-[#080808]">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/4 w-full h-[500px] bg-primary/5 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Selected Work</h2>
            <p className="text-white/60 text-lg max-w-xl">
              A showcase of premium digital experiences designed to elevate brands and drive measurable growth.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <Button variant="outline" className="border-white/10 bg-white/5 text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300">
              View All Projects
            </Button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className={`group relative ${project.featured ? 'md:col-span-2 md:aspect-[21/9]' : ''}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
            >
              <div className={`relative overflow-hidden rounded-2xl mb-6 bg-white/5 shadow-2xl border border-white/5 group-hover:border-white/10 transition-colors duration-500 ${project.featured ? 'aspect-video md:aspect-[21/9]' : 'aspect-[4/3]'}`}>
                {/* Image placeholder and color overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} z-10 opacity-0 group-hover:opacity-40 transition-opacity duration-700`}></div>
                <img 
                  src={project.image} 
                  alt={project.name} 
                  className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110 ease-out"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'%3E%3Crect width='800' height='600' fill='%23111'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='24' fill='%23333'%3EImage Loading...%3C/text%3E%3C/svg%3E";
                  }}
                />
                
                {/* View Project Button Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 z-20 bg-black/40 backdrop-blur-sm gap-4">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
                  >
                    <Button variant="premium" className="pointer-events-auto shadow-[0_0_30px_rgba(255,255,255,0.2)]" asChild>
                      <a href={project.demoLink} target={project.demoLink !== '#' ? "_blank" : "_self"} rel="noreferrer">
                        Visit Demo <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </motion.div>
                </div>
                
                {project.featured && (
                  <div className="absolute top-6 left-6 z-20 pointer-events-none">
                    <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-md border border-white/20 shadow-lg">
                      Featured Project
                    </span>
                  </div>
                )}
              </div>
              
              <div className="flex justify-between items-start px-2">
                <div>
                  <h3 className="text-2xl font-semibold text-white mb-2 group-hover:text-primary transition-colors duration-300">{project.name}</h3>
                  <p className="text-white/50 text-sm tracking-wide uppercase">{project.category}</p>
                </div>
                <a href={project.demoLink} target={project.demoLink !== '#' ? "_blank" : "_self"} rel="noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 group-hover:text-primary group-hover:border-primary/50 group-hover:bg-primary/10 transition-all duration-300 -translate-x-4 group-hover:translate-x-0 opacity-0 group-hover:opacity-100" aria-label={`View ${project.name} details`}>
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
