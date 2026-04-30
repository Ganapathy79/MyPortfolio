import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import { ParticleField } from "../ParticleField";
import { Hero3D } from "../Hero3D";
import profileImg from "@/assets/profile.png";

export function HeroSection() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-gradient-hero">
      <div className="absolute inset-0">
        <ParticleField />
      </div>
      {/* Glow blobs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 rounded-full bg-neon-purple/30 blur-[120px] animate-glow-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] rounded-full bg-neon-blue/25 blur-[140px] animate-glow-pulse" />

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center pt-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm">
            <Sparkles className="w-4 h-4 text-neon-cyan" />
            <span className="text-muted-foreground">Available for opportunities</span>
          </div>
          <h1 className="font-display font-bold leading-[0.95] text-5xl md:text-6xl lg:text-7xl tracking-tight">
            Hi, I'm <span className="text-gradient">Ganapathy P</span>
            <br />
            <span className="text-foreground/80 text-3xl md:text-4xl lg:text-5xl font-medium">
               Web Developer
            </span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
            I craft futuristic digital experiences — blending clean code, thoughtful design,
            and a touch of 3D magic. Currently building things that scale.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo("projects")}
              className="group relative px-7 py-3.5 rounded-xl bg-gradient-button text-primary-foreground font-semibold glow-shadow hover:glow-shadow-lg transition-all"
            >
              <span className="relative z-10 flex items-center gap-2">
                View Projects
                <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
              </span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo("contact")}
              className="px-7 py-3.5 rounded-xl glass font-semibold hover:bg-primary/10 transition-all"
            >
              Get in Touch
            </motion.button>
          </div>
          <div className="flex gap-8 pt-6 text-sm">
            <div>
              <div className="text-2xl font-bold text-gradient">15+</div>
              <div className="text-muted-foreground">Projects</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gradient">2+</div>
              <div className="text-muted-foreground">Years coding</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gradient">5+</div>
              <div className="text-muted-foreground">Technologies</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative h-[400px] md:h-[500px] lg:h-[600px] flex items-center justify-center"
        >
          <div className="absolute inset-0">
            <Hero3D />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.6, ease: "easeOut" }}
            className="relative z-10"
          >
            <div className="relative">
              <div className="absolute -inset-6 rounded-full bg-gradient-button blur-3xl opacity-50 animate-glow-pulse" />
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                className="relative rounded-full p-1.5 bg-gradient-to-br from-neon-purple via-neon-blue to-neon-cyan glow-shadow-lg"
              >
                <img
                  src={profileImg}
                  alt="Ganapathy P — Frontend Web Developer"
                  className="w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full object-cover border-4 border-background"
                />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex flex-col items-center gap-2 text-muted-foreground text-xs"
        >
          <span>Scroll</span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-foreground/50 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
