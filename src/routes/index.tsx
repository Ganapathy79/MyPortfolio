import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ganapathy P — Frontend Web Developer" },
      { name: "description", content: "Portfolio of Ganapathy P — frontend web developer crafting modern, responsive web experiences with HTML, CSS, and JavaScript." },
      { property: "og:title", content: "Ganapathy P — Frontend Web Developer" },
      { property: "og:description", content: "Futuristic portfolio showcasing projects, skills, and contact info." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative bg-background text-foreground">
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <HeroSection />
      <ProjectsSection />
      <AboutSection />
      <ContactSection />
    </main>
  );
}
