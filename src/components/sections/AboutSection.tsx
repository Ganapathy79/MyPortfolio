import { motion } from "framer-motion";
import { Code2, Database, Palette, Rocket } from "lucide-react";

const skills = [
  { name: "Frontend (React.js with Threejs)", level: 92 },
  { name: "Backend (Node.js)", level: 75 },
  { name: "UI/UX & Design Systems", level: 85 },
  { name: "3D / WebGL", level: 80 },
  
];

const stack = [
  { icon: Code2, label: "Languages", items: "C , JavaScript" },
  { icon: Palette, label: "Frontend", items: "React,  Three.js" },
  { icon: Database, label: "Backend & Database", items: "Node, Mongodb" },
  { icon: Rocket, label: "Creative Capabilities", items: "Video Editing, Content Creation" },
];

export function AboutSection() {
  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="absolute top-1/4 -right-40 w-[500px] h-[500px] rounded-full bg-neon-blue/15 blur-[140px]" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <div className="inline-block px-4 py-1.5 rounded-full glass text-xs uppercase tracking-widest text-muted-foreground">
              About Me
            </div>
            <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight">
              Engineer with a <span className="text-gradient">designer's eye</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm a 3rd-year CSE student who loves building products that feel as good as they
                work. My sweet spot is the intersection of clean architecture and beautiful UI.
              </p>
              <p>
                Outside of code, I explore generative art, contribute to open source, and obsess
                over good typography. Currently looking for full-time SDE roles where I can ship
                meaningful things.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-4">
              {stack.map((s) => (
                <motion.div
                  key={s.label}
                  whileHover={{ y: -4 }}
                  className="glass rounded-xl p-4 hover:border-primary/40 transition"
                >
                  <s.icon className="w-5 h-5 text-neon-cyan mb-2" />
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</div>
                  <div className="text-sm font-medium mt-1">{s.items}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass rounded-3xl p-8 space-y-6"
          >
            <h3 className="font-display font-bold text-2xl">Skills</h3>
            <div className="space-y-5">
              {skills.map((s, i) => (
                <div key={s.name} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{s.name}</span>
                    <span className="text-muted-foreground font-mono">{s.level}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-secondary overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: i * 0.1, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-button glow-shadow"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
