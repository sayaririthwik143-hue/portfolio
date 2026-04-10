import { motion } from "framer-motion";
import { getWhatsAppLink, WA_MESSAGES } from "@/lib/utils";

export const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 py-6 px-6 mix-blend-difference"
    >
      <div className="container mx-auto flex items-center justify-between">
        <a href="#" className="text-2xl font-display font-bold tracking-tighter text-white">
          Sayari <span className="text-white/50">Rithwik</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-sm font-medium uppercase tracking-widest text-white hover:text-white/70 transition-colors">About</a>
          <a href="#projects" className="text-sm font-medium uppercase tracking-widest text-white hover:text-white/70 transition-colors">Projects</a>
          <a href="#services" className="text-sm font-medium uppercase tracking-widest text-white hover:text-white/70 transition-colors">Services</a>
          <a
            href={getWhatsAppLink(WA_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium uppercase tracking-widest text-black bg-white px-6 py-2 rounded-full hover:scale-105 transition-transform"
          >
            Let's Talk
          </a>
        </div>
      </div>
    </motion.nav>
  );
};
