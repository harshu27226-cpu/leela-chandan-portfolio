import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/portfolio/Navbar";
import {
  About,
  Certifications,
  Contact,
  Education,
  Footer,
  Goals,
  Hackathon,
  Hero,
  Projects,
  Skills,
} from "@/components/portfolio/sections";
import { profile } from "@/lib/portfolio-data";

const title = `${profile.name} — AI Development Intern | B.Tech (AI) Student`;
const description =
  "Portfolio of Sidagam Leela Chandana, B.Tech (AI) student building AI and web projects with Python, JavaScript, React.js, Flask and TensorFlow, including BloodBridge from HackHERS 2.0.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Hackathon />
        <Education />
        <Certifications />
        <Goals />
        <Contact />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
