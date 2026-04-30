import emailjs from '@emailjs/browser';
import { motion } from "framer-motion";
import { Github, Linkedin, Youtube, Mail, Send } from "lucide-react";
import { useState } from "react";

const socials = [
  { icon: Github, href: "https://github.com/Ganapathy79", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/ganapathy66/", label: "LinkedIn" },
];

export function ContactSection() {
  const [sent, setSent] = useState(false);



const submit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  emailjs.sendForm(
    'service_gui9hm9',
    'template_at4egk8',
    e.currentTarget,
    'kc86cLWYoEg7Z5EDJ'
  ).then(
    () => {
      setSent(true);
      setTimeout(() => setSent(false), 3000);
    },
    (error) => {
      console.error(error);
      alert("Failed to send message ❌");
    }
  );
};

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-neon-purple/10 blur-[160px]" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 space-y-4"
        >
          <div className="inline-block px-4 py-1.5 rounded-full glass text-xs uppercase tracking-widest text-muted-foreground">
            Contact
          </div>
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight">
            Let's build <span className="text-gradient">something</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Got a project, opportunity, or just want to say hi? My inbox is always open.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 glass rounded-3xl p-8 space-y-5"
          >
           <FormField label="Your name" type="text" name="name" placeholder="Name" />
<FormField label="Email" type="email" name="email" placeholder="you@email.com" />
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-muted-foreground">Message</label>
             <textarea
               name="message"
              required
              rows={5}
              placeholder="Tell me about your project..."
                className="w-full bg-transparent border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition resize-none"
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full px-6 py-3.5 rounded-xl bg-gradient-button text-primary-foreground font-semibold glow-shadow hover:glow-shadow-lg transition-all flex items-center justify-center gap-2"
            >
              {sent ? "Message sent ✓" : (<>Send message <Send className="w-4 h-4" /></>)}
            </motion.button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-2 space-y-4"
          >
            <div className="glass rounded-3xl p-6 space-y-4">
              <h3 className="font-display font-bold text-lg">Find me online</h3>
              <div className="grid grid-cols-2 gap-3">
                {socials.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    whileHover={{ y: -3 }}
                    className="flex items-center gap-3 p-3 rounded-xl glass hover:border-primary/40 transition"
                  >
                    <s.icon className="w-4 h-4 text-neon-cyan" />
                    <span className="text-sm font-medium">{s.label}</span>
                  </motion.a>
                ))}
              </div>
            </div>
            <div className="glass rounded-3xl p-6 space-y-2">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Email</div>
              <a href="mailto:ganapathyx435@gmail.com" className="text-lg font-medium hover:text-gradient transition">
                ganapathyx435@gmail.com
              </a>
              <div className="text-xs uppercase tracking-widest text-muted-foreground pt-3">Based in</div>
              <div className="text-sm">Coimbatore, India</div>
            </div>
          </motion.div>
        </div>
      </div>

      <footer className="container mx-auto px-6 mt-24 pt-8 border-t border-border text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Ganapathy P. Crafted with care.</p>
      </footer>
    </section>
  );
}

function FormField({ label, type, placeholder, name }: { label: string; type: string; placeholder: string; name: string }) {
  return (
    <div className="space-y-2">
      <label className="text-xs uppercase tracking-widest text-muted-foreground">{label}</label>
     <input
  required
  type={type}
  name={name}
  placeholder={placeholder}
  className="w-full bg-transparent border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition"
/>
    </div>
  );
}
