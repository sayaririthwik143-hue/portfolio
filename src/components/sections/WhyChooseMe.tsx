import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const reasons = [
  "Uncompromising Quality & Attention to Detail",
  "Deep Expertise in Modern Tech Stacks (React, Three.js, AI)",
  "Conversion-Focused Design Philosophy",
  "Transparent Communication & Project Management",
  "Post-Launch Support & Optimization",
  "Bespoke Solutions Tailored to Your Brand",
];

export const WhyChooseMe = () => {
  return (
    <section className="py-32 relative z-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800"
                alt="Abstract Technology"
                className="object-cover w-full h-full opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black via-transparent to-black/50" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-medium tracking-widest uppercase text-white/50 mb-4">
              The Advantage
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold leading-tight mb-8">
              Why partner with me for your next big leap?
            </h3>
            <p className="text-white/60 text-lg mb-10">
              I don't just build websites; I engineer digital assets that generate revenue, automate your operations, and position your brand as an industry leader.
            </p>

            <ul className="space-y-4">
              {reasons.map((reason, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 text-lg"
                >
                  <CheckCircle2 className="w-6 h-6 text-white shrink-0" />
                  <span>{reason}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
