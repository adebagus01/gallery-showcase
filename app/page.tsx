import Footer from "@/components/Footer";
import FeaturedGallery from "@/components/FeaturedGallery";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Nav from "@/components/Nav";
import Preloader from "@/components/Preloader";
import ProjectIndex from "@/components/ProjectIndex";
import { featuredProjects, projects } from "@/data/projects";
import { StageProvider } from "@/lib/Stage";

export default function Home() {
  return (
    <StageProvider>
      <Preloader />
      <Nav />
      <main id="main">
        <Hero />
        <FeaturedGallery projects={featuredProjects} />
        <ProjectIndex projects={projects} />
        <Manifesto />
      </main>
      <Footer />
    </StageProvider>
  );
}
