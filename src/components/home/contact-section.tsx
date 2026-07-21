import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, MessageCircle, MapPin, Phone } from 'lucide-react';

export function ContactSection() {
  return (
    <section id="contact" className="py-32 relative bg-[#080808] border-t border-white/5">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full pointer-events-none opacity-50"></div>
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          <motion.div
            initial={{ opacity: 0, x: -30, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-medium tracking-widest uppercase mb-6 shadow-sm backdrop-blur-sm">
              Get in Touch
            </span>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Let's build something extraordinary.
            </h2>
            <p className="text-white/60 text-lg mb-12 max-w-md leading-relaxed">
              Ready to elevate your digital presence? Fill out the form or reach out directly. We typically respond within 24 hours.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-5 group">
                <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10 group-hover:bg-primary/10 group-hover:border-primary/30 transition-all duration-300">
                  <Phone className="text-primary w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="flex flex-col justify-center h-14">
                  <h4 className="text-white font-medium mb-1 group-hover:text-primary transition-colors duration-300">Call Us</h4>
                  <a href="tel:7349391605" className="text-white/60 hover:text-white transition-colors block">7349391605</a>
                </div>
              </div>

              <div className="flex items-start gap-5 group">
                <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10 group-hover:bg-primary/10 group-hover:border-primary/30 transition-all duration-300">
                  <Mail className="text-primary w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="flex flex-col justify-center h-14">
                  <h4 className="text-white font-medium mb-1 group-hover:text-primary transition-colors duration-300">Email Us</h4>
                  <a href="mailto:hello@webboxstudio.com" className="text-white/60 hover:text-white transition-colors block">hello@webboxstudio.com</a>
                </div>
              </div>
              
              <div className="flex items-start gap-5 group">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/30 shadow-[0_0_15px_rgba(0,102,255,0.2)] group-hover:shadow-[0_0_25px_rgba(0,102,255,0.4)] transition-all duration-300">
                  <MessageCircle className="text-primary w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="flex flex-col justify-center h-14">
                  <h4 className="text-white font-medium mb-2 group-hover:text-primary transition-colors duration-300">WhatsApp</h4>
                  <a href="https://wa.me/917349391605" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors text-sm underline underline-offset-4 decoration-white/20 hover:decoration-white">
                    Message us directly
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-5 group">
                <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10 group-hover:bg-primary/10 group-hover:border-primary/30 transition-all duration-300">
                  <MapPin className="text-primary w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="flex flex-col justify-center h-14">
                  <h4 className="text-white font-medium mb-1 group-hover:text-primary transition-colors duration-300">Studio</h4>
                  <p className="text-white/60 m-0">Available Worldwide</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form className="glass-card p-8 md:p-10 rounded-2xl flex flex-col gap-6 relative overflow-hidden" onSubmit={(e) => e.preventDefault()}>
              <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
              
              <h3 className="text-2xl font-semibold text-white mb-2">Request a Free Demo</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="text-sm font-medium text-white/80">First Name</label>
                  <Input id="firstName" placeholder="John" className="bg-white/5 border-white/10 text-white placeholder:text-white/20 focus-visible:ring-primary/50 focus-visible:border-primary/50 h-12" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="text-sm font-medium text-white/80">Last Name</label>
                  <Input id="lastName" placeholder="Doe" className="bg-white/5 border-white/10 text-white placeholder:text-white/20 focus-visible:ring-primary/50 focus-visible:border-primary/50 h-12" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-white/80">Work Email</label>
                <Input id="email" type="email" placeholder="john@company.com" className="bg-white/5 border-white/10 text-white placeholder:text-white/20 focus-visible:ring-primary/50 focus-visible:border-primary/50 h-12" />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium text-white/80">Phone Number (Optional)</label>
                <Input id="phone" type="tel" placeholder="7349391605" className="bg-white/5 border-white/10 text-white placeholder:text-white/20 focus-visible:ring-primary/50 focus-visible:border-primary/50 h-12" />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-white/80">Project Details</label>
                <Textarea id="message" placeholder="Tell us about your goals, timeline, and budget..." className="bg-white/5 border-white/10 text-white placeholder:text-white/20 focus-visible:ring-primary/50 focus-visible:border-primary/50 min-h-[120px] resize-none" />
              </div>
              
              <Button type="submit" variant="premium" size="lg" className="w-full mt-2 group relative overflow-hidden">
                <span className="relative z-10 flex items-center justify-center">
                  Send Request
                  <motion.div
                    className="ml-2"
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    &rarr;
                  </motion.div>
                </span>
              </Button>
              
              <p className="text-xs text-center text-white/40 mt-2">
                By submitting this form, you agree to our privacy policy.
              </p>
            </form>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
