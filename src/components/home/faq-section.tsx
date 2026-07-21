import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FaqSection() {
  const faqs = [
    {
      question: "How long does it take to build a custom website?",
      answer: "A standard custom website typically takes 4-6 weeks from discovery to launch. More complex projects with advanced functionality (like e-commerce or custom web apps) may take 8-12 weeks. We establish a clear timeline during our initial strategy session."
    },
    {
      question: "Do you use templates?",
      answer: "No. Every website we build is 100% custom-designed for your brand. We believe templates constrain growth and fail to differentiate you from competitors. Our design process starts from a blank canvas tailored to your specific goals."
    },
    {
      question: "Will my website be mobile-friendly?",
      answer: "Absolutely. With over 60% of web traffic coming from mobile devices, we employ a mobile-first design approach. Your site will look and perform flawlessly across all devices—from smartphones to large desktop monitors."
    },
    {
      question: "Do you help with SEO?",
      answer: "Yes. All our websites are built with technical SEO best practices embedded in the code. We ensure rapid load times, proper semantic HTML structure, optimized imagery, and correct meta tags to give you a strong foundation for search engine rankings."
    },
    {
      question: "Can I update the website myself after launch?",
      answer: "Yes! We build our sites on modern, user-friendly Content Management Systems (CMS). Before handoff, we provide a personalized training session so you and your team can easily update text, images, and add new pages without needing to touch code."
    }
  ];

  return (
    <section id="faq" className="py-32 relative bg-[#080808]">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-white/60 text-lg">
            Everything you need to know about working with WebBox Studio.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-white hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-white/60 text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
