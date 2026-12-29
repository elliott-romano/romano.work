import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import NavEffects from "@/components/NavEffects";

export const metadata: Metadata = { title: "Instrument MFA Thesis - Elliott Romano" };

// Draft case study page. Nothing links here yet; it keeps the older nav markup it had.
export default function InstrumentPage() {
  return (
    <>
      <div className="marquee">
        <div className="marquee-content">currently seeking full-time &amp; contract opportunities</div>
      </div>

      <nav className="sticky-nav" style={{ opacity: 1, pointerEvents: "auto" }}>
        <div className="nav-container">
          <div className="nav-left">
            <Link href="/" className="nav-link">
              Works
            </Link>
            <Link href="/info" className="nav-link">
              Info
            </Link>
          </div>
          <div className="nav-center">
            <h1 className="site-title">Elliott Romano</h1>
          </div>
          <div className="nav-right"></div>
        </div>
      </nav>
      <h1 className="title-blend" style={{ opacity: 1 }}>
        Elliott Romano
      </h1>
      <NavEffects hasHero={false} />

      <main className="main-content fade-in">
        <section className="case-study-header fade-in-delay-1">
          <div className="project-info-card">
            <div className="project-header-left">
              <h1 className="case-study-title">Instrument MFA Thesis</h1>
              <div className="project-meta">
                <span className="project-year">2025</span>
                <span className="project-tags">Print, Research</span>
              </div>
            </div>
            <div className="project-header-right">
              <p className="project-overview">
                Instrument is the culmination of a three-year inquiry into what it means to design tools that
                perform. It is part research project and part artist book. The thesis explores how real-time feedback
                systems, both analog and digital, can function as graphic instruments: systems that generate visual
                and linguistic output through performance.
              </p>
            </div>
          </div>
        </section>

        <section className="case-study-content fade-in-delay-2">
          <div className="content-section">
            <h2 className="section-title">Introduction</h2>
            <p className="section-text">
              Through essays, interviews, and custom tools of my own design, the book frames design as an
              instrumental practice that exists in the space between recording and live expression.
            </p>
          </div>

          <div className="content-section">
            <h2 className="section-title">Process</h2>
            <p className="section-text">
              The development of Instrument involved extensive research into the history of graphic design tools,
              interviews with practitioners working at the intersection of design and performance, and the creation
              of custom software tools that demonstrate the principles explored in the thesis.
            </p>
          </div>

          <div className="content-section">
            <h2 className="section-title">Media</h2>
            <div className="media-gallery">
              <div className="gallery-item">
                <img src="/assets/index/instrument/instrument_book.png" alt="Instrument Book" className="gallery-image" />
                <p className="media-caption">Instrument book cover and interior spreads</p>
              </div>
              <div className="gallery-item">
                {/* This video file isn't in the repo on the live branch either. */}
                <video
                  className="gallery-video"
                  autoPlay
                  muted
                  loop
                  playsInline
                  controlsList="nodownload nofullscreen noremoteplayback"
                  disablePictureInPicture
                >
                  <source src="/assets/index/instrument/book-square 5.mp4" type="video/mp4" />
                </video>
                <p className="media-caption">Interactive demonstration of the thesis concepts</p>
              </div>
            </div>
          </div>

          <div className="content-section">
            <h2 className="section-title">Conclusion</h2>
            <p className="section-text">
              Instrument proposes a new framework for understanding design as a performative practice, where tools
              become instruments for creative expression rather than static objects for production.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
