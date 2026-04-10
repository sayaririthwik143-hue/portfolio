import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { getWhatsAppLink, WA_MESSAGES } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Aura E-Commerce",
    category: "Websites",
    description: "A high-conversion, 3D-enhanced e-commerce platform built with Next.js and React Three Fiber.",
    image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?auto=format&fit=crop&q=80&w=800",
    waMessage: WA_MESSAGES.website,
  },
  {
    title: "Nexus AI Agent",
    category: "AI",
    description: "An intelligent customer support agent powered by advanced LLMs, reducing response time by 80%.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    waMessage: WA_MESSAGES.aiAgent,
  },
  {
    title: "FinTrack Mobile",
    category: "Apps",
    description: "A sleek, intuitive financial tracking application with real-time data synchronization.",
    image: "https://images.unsplash.com/photo-1616469829581-73993eb86b02?auto=format&fit=crop&q=80&w=800",
    waMessage: WA_MESSAGES.app,
  },
  {
    title: "Workflow Automator",
    category: "Automation",
    description: "A custom automation pipeline integrating 15+ SaaS tools, saving clients 40 hours weekly.",
    image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?auto=format&fit=crop&q=80&w=800",
    waMessage: WA_MESSAGES.automation,
  },
];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
        className="group relative h-full flex flex-col"
      >
        <div
          className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-6 bg-white/5 border border-white/10"
          style={{ transform: "translateZ(20px)" }}
        >
          <img
            src={project.image}
            alt={project.title}
            className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="absolute bottom-0 left-0 w-full p-8 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <a
              href={getWhatsAppLink(project.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-medium hover:scale-105 transition-transform"
            >
              Order Similar <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
        
        <div style={{ transform: "translateZ(30px)" }}>
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-2xl font-bold">{project.title}</h4>
            <span className="text-xs font-medium tracking-widest uppercase text-white/40 border border-white/10 px-3 py-1 rounded-full">
              {project.category}
            </span>
          </div>
          <p className="text-white/60">{project.description}</p>
        </div>
      </motion.div>
    </div>
  );
};

export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative z-10">
      <div className="container mx-auto px-6">
        <div className="mb-16 md:mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium tracking-widest uppercase text-white/50 mb-4"
          >
            Selected Works
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-bold"
          >
            Featured Projects
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
