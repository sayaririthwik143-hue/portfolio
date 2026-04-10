import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { getWhatsAppLink, WA_MESSAGES } from "@/lib/utils";
import { Globe, Bot, Smartphone, Zap, Cloud, Palette, ChevronLeft, ChevronRight } from "lucide-react";
import { Tooltip } from "@/components/ui/Tooltip";

const services = [
  {
    icon: <Globe className="w-8 h-8 text-white" />,
    title: "Premium Websites",
    description: "High-conversion, 3D-enhanced web experiences that elevate your brand and captivate your audience.",
    waMessage: WA_MESSAGES.website,
  },
  {
    icon: <Bot className="w-8 h-8 text-white" />,
    title: "AI Agents",
    description: "Intelligent, context-aware AI assistants that automate customer support and internal workflows.",
    waMessage: WA_MESSAGES.aiAgent,
  },
  {
    icon: <Smartphone className="w-8 h-8 text-white" />,
    title: "App Development",
    description: "Sleek, performant cross-platform applications designed for maximum user engagement.",
    waMessage: WA_MESSAGES.app,
  },
  {
    icon: <Zap className="w-8 h-8 text-white" />,
    title: "Automation Systems",
    description: "Bespoke automation pipelines that connect your tools and save you hundreds of hours.",
    waMessage: WA_MESSAGES.automation,
  },
  {
    icon: <Cloud className="w-8 h-8 text-white" />,
    title: "Cloud Infrastructure",
    description: "Scalable, secure, and high-performance cloud architectures designed for modern enterprise needs.",
    waMessage: WA_MESSAGES.general,
  },
  {
    icon: <Palette className="w-8 h-8 text-white" />,
    title: "UI/UX Design",
    description: "Cinematic, user-centric design systems that prioritize both aesthetic beauty and functional clarity.",
    waMessage: WA_MESSAGES.general,
  },
];

export const Services = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(4);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(4);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(0, services.length - itemsPerPage);

  const next = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const goTo = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section id="services" className="py-32 relative z-10 bg-white/5 border-y border-white/5 backdrop-blur-sm">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium tracking-widest uppercase text-white/50 mb-4"
          >
            Capabilities
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-bold"
          >
            Digital Solutions
          </motion.h3>
        </div>

        <div className="relative group/carousel">
          <div className="overflow-hidden">
            <motion.div
              className="flex gap-6"
              animate={{ x: `calc(-${currentIndex * (100 / itemsPerPage)}% - ${currentIndex * (24 / itemsPerPage)}px)` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {services.map((service, index) => (
                <div
                  key={index}
                  className="shrink-0"
                  style={{ width: `calc(${100 / itemsPerPage}% - ${(24 * (itemsPerPage - 1)) / itemsPerPage}px)` }}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group p-8 rounded-2xl bg-black/40 border border-white/10 hover:bg-white/5 transition-colors duration-500 flex flex-col h-full"
                  >
                    <div className="mb-6">
                      <Tooltip text={service.title}>
                        <div className="p-2 rounded-lg bg-white/5 border border-white/10 group-hover:border-white/30 transition-colors inline-block">
                          {service.icon}
                        </div>
                      </Tooltip>
                    </div>
                    <h4 className="text-xl font-bold mb-4">{service.title}</h4>
                    <p className="text-white/50 mb-8 flex-grow">{service.description}</p>
                    
                    <a
                      href={getWhatsAppLink(service.waMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm font-medium uppercase tracking-wider text-white/70 group-hover:text-white transition-colors mt-auto"
                    >
                      Order Now <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                    </a>
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Navigation Arrows */}
          {services.length > itemsPerPage && (
            <>
              <button
                onClick={prev}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white hover:text-black transition-all duration-300 opacity-0 group-hover/carousel:opacity-100 z-20"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={next}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white hover:text-black transition-all duration-300 opacity-0 group-hover/carousel:opacity-100 z-20"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          {/* Dots */}
          {services.length > itemsPerPage && (
            <div className="flex justify-center gap-2 mt-12">
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    currentIndex === i ? "bg-white w-8" : "bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

