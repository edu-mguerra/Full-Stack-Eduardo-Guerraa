import "./globals.css";
import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import FeaturedProjects from "@/components/projectsDestaque";
import Education from "@/components/education";
import Projects from "@/components/projectsGit";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <FeaturedProjects />
      <Education />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}
