import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import {
  ExternalLink,
  Github,
  Code2,
  X,
} from "lucide-react";

const projects = [
  {
    title: "Shanghai Chinese Kitchen",
    description:
      "A modern, responsive restaurant website featuring an elegant UI, interactive menu showcase, and seamless user experience. Optimized for performance and deployed on Vercel.",
    longDescription:
      "A full-stack restaurant application featuring a dynamic menu, shopping cart functionality, and a seamless checkout process. The UI is designed with modern aesthetics, utilizing Tailwind CSS for responsive layouts and Framer Motion for fluid animations. It includes an admin dashboard for managing orders and menu items, demonstrating strong product thinking and backend integration.",
    image: `${(import.meta as any).env.BASE_URL}projects/shanghai.png`,
    tags: ["React", "Tailwind CSS", "Vercel", "Framer Motion", "Node.js"],
    github: "#",
    live: "https://shangai-chinese-kitchen.vercel.app/",
  },
  {
    title: "Eggzilla Website",
    description:
      "A dynamic and engaging brand website for Eggzilla. Built with modern web technologies to showcase products with high performance and smooth animations.",
    longDescription:
      "A high-performance brand website built to showcase Eggzilla's unique product offerings. It features an interactive product viewer, smooth scroll animations powered by GSAP, and a highly optimized Lighthouse score. The site is fully responsive, ensuring a premium user experience across all devices, and integrates seamlessly with modern deployment pipelines.",
    image: `${(import.meta as any).env.BASE_URL}projects/eggzilla.png`,
    tags: ["React", "Node.js", "Render", "GSAP", "SEO"],
    github: "#",
    live: "https://eggzilla-website.onrender.com/",
  },
];

function ProjectCard({
  project,
  index,
  onClick,
}: {
  key?: number | string;
  project: (typeof projects)[0];
  index: number;
  onClick: () => void;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="glass-card group cursor-pointer"
      onClick={onClick}
    >
      {/* Hover glow */}
      <div className="glass-card-glow" />

      <div className="glass-card-inner">
        {/* Project Image */}
        <div className="glass-card-image">
          <div className="glass-card-image-overlay" />
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          {/* macOS dots */}
          <div className="absolute top-0 left-0 right-0 p-4 z-20 flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80 shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80 shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
            <div className="w-3 h-3 rounded-full bg-green-500/80 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
          </div>
        </div>

        {/* Content */}
        <div className="p-8 flex flex-col flex-grow">
          <div className="flex items-center gap-3 mb-4">
            <Code2 className="text-orange-400" size={24} />
            <h3 className="text-2xl font-bold text-white group-hover:text-orange-300 transition-colors">
              {project.title}
            </h3>
          </div>
          <p className="text-slate-400 mb-8 flex-grow leading-relaxed">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag, j) => (
              <span key={j} className="glass-tag">
                {tag}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-4 pt-6 border-t border-white/10 mt-auto">
            <a
              href={project.github}
              onClick={(e) => e.stopPropagation()}
              className="glass-btn"
            >
              <Github size={18} /> Source
            </a>
            <a
              href={project.live}
              onClick={(e) => e.stopPropagation()}
              className="glass-btn-primary"
            >
              <ExternalLink size={18} /> Live Demo
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[0] | null
  >(null);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="relative bg-[#020617] min-h-screen overflow-hidden py-32"
    >
      {/* Background grid */}
      <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      {/* Ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-orange-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 tracking-tighter drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">
            PROJECT FILES
          </h2>
          <p className="text-orange-400 mt-6 text-xl font-mono">
            {"<Showcase />"}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, i) => (
            <ProjectCard
              key={i}
              project={project}
              index={i}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Modal Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-6"
          >
            <div
              className="absolute inset-0 bg-[#020617]/80 backdrop-blur-xl"
              onClick={() => setSelectedProject(null)}
            />
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-slate-900/90 backdrop-blur-2xl border border-orange-500/50 rounded-3xl shadow-[0_0_80px_rgba(99,102,241,0.3)] flex flex-col md:flex-row"
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedProject(null);
                }}
                className="absolute top-4 right-4 z-20 p-2 bg-black/50 hover:bg-black/80 text-white rounded-full backdrop-blur-md transition-colors border border-white/10"
              >
                <X size={24} />
              </button>

              <div className="w-full md:w-1/2 h-64 md:h-auto relative shrink-0">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-900/90 via-slate-900/40 to-transparent" />
              </div>

              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col">
                <div className="flex items-center gap-3 mb-6">
                  <Code2 className="text-orange-400" size={32} />
                  <h3 className="text-3xl md:text-4xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                </div>

                <p className="text-slate-300 text-lg leading-relaxed mb-8 flex-grow">
                  {selectedProject.longDescription}
                </p>

                <div className="mb-8">
                  <h4 className="text-sm font-mono text-orange-400 mb-4 uppercase tracking-wider">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag, j) => (
                      <span
                        key={j}
                        className="px-4 py-2 bg-orange-500/10 text-orange-200 rounded-xl text-sm font-medium border border-orange-500/20 shadow-[0_0_10px_rgba(99,102,241,0.1)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 pt-6 border-t border-white/10 mt-auto">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors bg-white/5 px-6 py-3 rounded-xl border border-white/10 hover:border-white/20"
                  >
                    <Github size={20} /> Source Code
                  </a>
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-2 text-sm font-medium text-white transition-all ml-auto bg-orange-600 hover:bg-orange-500 px-6 py-3 rounded-xl shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:shadow-[0_0_30px_rgba(99,102,241,0.6)]"
                  >
                    <ExternalLink size={20} /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
