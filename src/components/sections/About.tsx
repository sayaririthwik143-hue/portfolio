import { motion } from "framer-motion";

export const About = () => {
  return (
    <section id="about" className="py-32 relative z-10 bg-black/50 backdrop-blur-md border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-medium tracking-widest uppercase text-white/50 mb-4">
              About Me
            </h2>
            <h3 className="text-3xl md:text-5xl font-display font-bold leading-tight mb-6">
              Architecting the future of digital interaction.
            </h3>
            <p className="text-white/60 text-lg leading-relaxed mb-6">
              With over a decade of relentless pursuit in software engineering and design, I specialize in forging digital products that are not just functional, but extraordinary. I bridge the gap between complex backend systems and cinematic frontend experiences.
            </p>
            <p className="text-white/60 text-lg leading-relaxed">
              My expertise spans across high-performance web applications, intelligent AI integrations, and bespoke automation systems designed to scale businesses and captivate users.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden relative border border-white/10 bg-white/5 backdrop-blur-sm p-8 flex flex-col justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
              <div className="space-y-8 relative z-10">
                <div>
                  <h4 className="text-xl font-bold mb-2">Engineering Excellence</h4>
                  <p className="text-white/50">Clean architecture, scalable systems, and uncompromising performance.</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">AI Integration</h4>
                  <p className="text-white/50">Leveraging cutting-edge language models to build intelligent agents and automated workflows.</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Cinematic Design</h4>
                  <p className="text-white/50">Crafting immersive, 3D-enhanced interfaces that leave a lasting impression.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
