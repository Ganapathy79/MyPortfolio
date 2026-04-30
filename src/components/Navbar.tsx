import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const links = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      for (const l of links) {
        const el = document.getElementById(l.id);
        if (el) {
          const r = el.getBoundingClientRect();
          if (r.top <= 120 && r.bottom >= 120) setActive(l.id);
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="container mx-auto px-6">
        <nav className={`glass rounded-2xl flex items-center justify-between px-6 py-3 transition-all ${scrolled ? "shadow-card" : ""}`}>
          <button onClick={() => go("home")} className="font-display font-bold text-lg tracking-tight">
            <span className="text-gradient">{"<"}GP{"/>"}</span>
          </button>
          <ul className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => go(l.id)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    active === l.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {l.label}
                  {active === l.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-lg bg-primary/15 border border-primary/30"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>
          <button
            onClick={() => go("contact")}
            className="hidden md:inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium bg-gradient-button text-primary-foreground hover:opacity-90 transition"
          >
            Hire Me
          </button>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg glass"
            aria-label="Menu"
          >
            <div className="space-y-1.5">
              <span className={`block w-5 h-px bg-foreground transition ${open ? "translate-y-[6px] rotate-45" : ""}`} />
              <span className={`block w-5 h-px bg-foreground transition ${open ? "opacity-0" : ""}`} />
              <span className={`block w-5 h-px bg-foreground transition ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
            </div>
          </button>
        </nav>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-2 glass rounded-2xl p-4 flex flex-col gap-1"
          >
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="text-left px-4 py-3 rounded-lg text-sm font-medium hover:bg-primary/15"
              >
                {l.label}
              </button>
            ))}
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
