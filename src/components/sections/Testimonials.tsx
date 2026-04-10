import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "CEO, TechFlow",
    content: "Sayari transformed our digital presence. The 3D website he built increased our conversion rate by 150% in the first month.",
    rating: 5,
  },
  {
    name: "Marcus Chen",
    role: "Founder, AI Solutions",
    content: "The AI agent Sayari integrated into our customer service pipeline is flawless. It handles 80% of our queries automatically.",
    rating: 5,
  },
  {
    name: "Elena Rodriguez",
    role: "Director, InnovateX",
    content: "Working with Sayari is a premium experience. His attention to detail and cinematic design approach is unmatched in the industry.",
    rating: 5,
  },
];

export const Testimonials = () => {
  return (
    <section className="py-32 relative z-10 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium tracking-widest uppercase text-white/50 mb-4"
          >
            Client Success
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-bold"
          >
            Trusted by Leaders
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 relative"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-white text-white" />
                ))}
              </div>
              <p className="text-lg text-white/80 mb-8 leading-relaxed">"{testimonial.content}"</p>
              <div>
                <h4 className="font-bold">{testimonial.name}</h4>
                <p className="text-sm text-white/50">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
