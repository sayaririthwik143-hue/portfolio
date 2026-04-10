import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const AnimatedCounter = ({ value, suffix = "" }: { value: number; suffix?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = value / (duration / 16); // 60fps

      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

export const Stats = () => {
  return (
    <section className="py-20 relative z-10 border-y border-white/10 bg-black/80 backdrop-blur-md">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-5xl md:text-6xl font-display font-bold mb-2">
              <AnimatedCounter value={10} suffix="+" />
            </div>
            <div className="text-sm uppercase tracking-widest text-white/50">Years Experience</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="text-5xl md:text-6xl font-display font-bold mb-2">
              <AnimatedCounter value={150} suffix="+" />
            </div>
            <div className="text-sm uppercase tracking-widest text-white/50">Projects Delivered</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="text-5xl md:text-6xl font-display font-bold mb-2">
              <AnimatedCounter value={99} suffix="%" />
            </div>
            <div className="text-sm uppercase tracking-widest text-white/50">Client Satisfaction</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="text-5xl md:text-6xl font-display font-bold mb-2">
              <AnimatedCounter value={24} suffix="/7" />
            </div>
            <div className="text-sm uppercase tracking-widest text-white/50">Support & Maintenance</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
