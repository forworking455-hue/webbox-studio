import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { HeroSection } from '@/components/home/hero-section';
import { AboutSection } from '@/components/home/about-section';
import { WhyChooseUsSection } from '@/components/home/why-choose-us';
import { PortfolioSection } from '@/components/home/portfolio-section';
import { ServicesSection } from '@/components/home/services-section';
import { ProcessSection } from '@/components/home/process-section';
import { TestimonialsSection } from '@/components/home/testimonials-section';
import { FaqSection } from '@/components/home/faq-section';
import { ContactSection } from '@/components/home/contact-section';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white selection:bg-primary selection:text-white">
      <div className="noise-overlay"></div>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <WhyChooseUsSection />
        <PortfolioSection />
        <ServicesSection />
        <ProcessSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
