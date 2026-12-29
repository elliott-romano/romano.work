import SiteNav from "@/components/SiteNav";
import Footer from "@/components/Footer";
import HoverPreview from "@/components/HoverPreview";
import ProjectList from "@/components/ProjectList";
import { projects } from "@/lib/projects";

export default function WorkPage() {
  return (
    <>
      <SiteNav hasHero />

      <main className="main-content fade-in">
        <section className="hero-section fade-in-delay-1">
          <div className="intro-card">
            <p className="intro-paragraph">
              Elliott Romano is a graphic designer specializing in software, tools, and interactive spaces. He
              creates{" "}
              <HoverPreview src="/assets/hover/vs.mov" type="video">
                visual systems
              </HoverPreview>{" "}
              and{" "}
              <HoverPreview src="/assets/hover/interface.mp4" type="video">
                interfaces
              </HoverPreview>{" "}
              that help people understand, shape, and play with technology.
            </p>
          </div>
        </section>

        <section className="projects-section fade-in-delay-3">
          <div className="projects-header" />
          <ProjectList projects={projects} />
        </section>
      </main>

      <Footer />
    </>
  );
}
