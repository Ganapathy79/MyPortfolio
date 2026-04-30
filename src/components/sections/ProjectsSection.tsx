import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const GH = "https://github.com/Ganapathy79";

const projects = [
  {
    title: "E-Learning Platform",
    description: "Responsive e-learning website with course listings, lesson pages, and a clean learner-focused UI.",
    tags: ["HTML", "CSS", "JavaScript"],
    github: GH,
    demo: GH,
    accent: "from-neon-purple/40 to-neon-blue/30",
  },
  {
    title: "Food Ordering System",
    description: "Web-based food ordering interface with menu browsing, cart management, and order summary.",
    tags: ["HTML", "CSS", "JavaScript"],
    github: GH,
    demo: GH,
    accent: "from-neon-cyan/40 to-neon-purple/30",
  },
  {
    title: "Tic Tac Toe",
    description: "Classic Tic Tac Toe game built for the web with smooth interactions and win detection.",
    tags: ["HTML", "CSS", "JavaScript"],
    github: GH,
    demo: GH,
    accent: "from-neon-blue/40 to-neon-cyan/30",
  },
  {
    title: "Calculator",
    description: "A sleek, fully functional calculator website supporting standard arithmetic operations.",
    tags: ["HTML", "CSS", "JavaScript"],
    github: GH,
    demo: GH,
    accent: "from-neon-purple/40 to-neon-cyan/30",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-neon-purple/10 blur-[140px]" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-4"
        >
          <div className="inline-block px-4 py-1.5 rounded-full glass text-xs uppercase tracking-widest text-muted-foreground">
            Selected Work
          </div>
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight">
            Recent <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A handful of things I've built — from full-stack apps to creative experiments.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -8 }}
              className="group relative rounded-2xl glass p-6 overflow-hidden hover:border-primary/40 transition-all duration-500"
            >
              <div className={`absolute -top-20 -right-20 w-48 h-48 rounded-full bg-gradient-to-br ${p.accent} blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative space-y-4">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-xl bg-gradient-button flex items-center justify-center font-mono text-primary-foreground font-bold glow-shadow">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="flex gap-2">
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg glass flex items-center justify-center hover:bg-primary/20 transition" aria-label="GitHub">
                      <Github className="w-4 h-4" />
                    </a>
                    <a href={p.demo} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg glass flex items-center justify-center hover:bg-primary/20 transition" aria-label="Live demo">
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
                <h3 className="font-display font-bold text-2xl tracking-tight group-hover:text-gradient transition">
                  {p.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{p.description}</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {p.tags.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-md text-xs font-mono bg-primary/10 text-primary border border-primary/20">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
