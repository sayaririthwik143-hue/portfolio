import { motion } from "framer-motion";
import { getWhatsAppLink, WA_MESSAGES } from "@/lib/utils";
import { Mail, Phone, MessageSquare } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contact" className="py-32 relative z-10 bg-white/5 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium tracking-widest uppercase text-white/50 mb-4"
          >
            Initiate Project
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-bold mb-6"
          >
            Let's build something extraordinary.
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/60"
          >
            Ready to transform your digital presence? Reach out directly via WhatsApp for the fastest response.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <motion.a
            href={getWhatsAppLink(WA_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-center p-10 rounded-2xl bg-black border border-white/10 hover:border-white/30 transition-colors group"
          >
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <MessageSquare className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-xl font-bold mb-2">WhatsApp</h4>
            <p className="text-white/50 text-center">Fastest response time. Let's chat about your project.</p>
          </motion.a>

          <motion.a
            href="mailto:sayaririthwik143@gmail.com"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col items-center p-10 rounded-2xl bg-black border border-white/10 hover:border-white/30 transition-colors group"
          >
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-xl font-bold mb-2">Email</h4>
            <p className="text-white/50 text-center">sayaririthwik143@gmail.com</p>
          </motion.a>

          <motion.a
            href="tel:+918790806359"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="flex flex-col items-center p-10 rounded-2xl bg-black border border-white/10 hover:border-white/30 transition-colors group"
          >
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Phone className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-xl font-bold mb-2">Phone</h4>
            <p className="text-white/50 text-center">+91 8790806359</p>
          </motion.a>
        </div>
      </div>
    </section>
  );
};
