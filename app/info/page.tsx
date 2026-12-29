import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import Footer from "@/components/Footer";
import EmailCopy from "@/components/EmailCopy";

export const metadata: Metadata = { title: "elliott romano - info" };

const current = [
  { company: "Darkroom Engineering", role: "Senior Designer", location: "Remote" },
  { company: "Freelance", role: "Designer", location: "Portland, OR" },
];

const past = [
  { company: "Docker", role: "Product Designer", location: "Boston, MA" },
  { company: "RISD Museum", role: "Digital Designer", location: "Providence, RI" },
  { company: "Brown Political Review", role: "Designer", location: "Providence, RI" },
  { company: "DigitalOcean", role: "Senior Product Designer II", location: "New York, NY" },
  { company: "Percolate Industries", role: "Product Designer", location: "New York, NY" },
];

const education = [
  { degree: "MFA, Graphic Design", school: "Rhode Island School of Design, 2025" },
  { degree: "BFA, Photography", school: "Rhode Island School of Design, 2013" },
];

const teaching = [
  { school: "Rhode Island School of Design", courses: "Introduction to Computation, Web Design" },
  { school: "Pratt Institute", courses: "Introduction to Digital Product Design, Web Design" },
];

const capabilities = [
  "Agentic Development",
  "Brand Identity Development",
  "Custom Design Tooling",
  "Data Visualization",
  "Digital Product Design",
  "Motion Design",
  "Printed Matter",
  "Web Design and Buildouts",
];

export default function InfoPage() {
  return (
    <>
      <SiteNav />

      <main className="main-content fade-in">
        <section className="info-section">
          <div className="info-grid fade-in-delay-1">
            {/* Column 1 - Profile */}
            <div className="info-column">
              <h2 className="info-section-heading">Profile</h2>
              <div className="info-card">
                <div className="profile-content">
                  <p>
                    <strong>
                      Elliott [b. 1989] is a graphic designer/educator specializing in product, motion, &amp;
                      interactive design projects.
                    </strong>
                  </p>
                  <p>
                    His studio and research practice investigates the design of software and expressive tools that
                    lead to meaningful non-deterministic outcomes.
                  </p>
                  <p>
                    He holds a master&apos;s degree from Rhode Island School of Design and is based in the Pacific
                    Northwest.
                  </p>
                </div>
                <div className="profile-image">
                  <img src="/assets/info/profile.jpeg" alt="Elliott Romano" />
                  <div className="image-caption">Photograph by Ben Denzer</div>
                </div>

                <div className="social-links">
                  <a href="https://www.instagram.com/e_romano/" target="_blank" className="social-link">
                    <span>Instagram</span>{" "}
                    <span className="link-icon">↗</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/elliott-romano-02b95673"
                    target="_blank"
                    className="social-link"
                  >
                    <span>LinkedIn</span>{" "}
                    <span className="link-icon">↗</span>
                  </a>
                  <EmailCopy email="elliottmatthewromano@gmail.com" />
                </div>
              </div>

              <h2 className="info-section-heading">Colophon</h2>
              <div className="info-card colophon-card">
                <div className="colophon-row">
                  <span className="colophon-label">Typeface in use</span>
                  <span className="colophon-value">Union by Radim Peško</span>
                </div>
                <div className="colophon-row">
                  <span className="colophon-label">Last updated</span>
                  <span className="colophon-value">May 8, 2026</span>
                </div>
              </div>
            </div>

            {/* Column 2 - Experience */}
            <div className="info-column">
              <h2 className="info-section-heading">Currently</h2>
              <div className="info-card experience-card">
                {current.map((j) => (
                  <div className="experience-item" key={j.company}>
                    <div className="company-name">{j.company}</div>
                    <div className="role">{j.role}</div>
                    <div className="location">{j.location}</div>
                  </div>
                ))}
              </div>

              <h3 className="past-heading">Past Experience</h3>
              <div className="info-card experience-card">
                {past.map((j) => (
                  <div className="past-experience-item" key={j.company}>
                    <div className="company-name">{j.company}</div>
                    <div className="role">{j.role}</div>
                    <div className="location">{j.location}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 3 - Education, Teaching, Capabilities */}
            <div className="info-column">
              <h2 className="info-section-heading">Education</h2>
              <div className="info-card education-card">
                {education.map((e) => (
                  <div className="education-item" key={e.degree}>
                    <div className="degree">{e.degree}</div>
                    <div className="school">{e.school}</div>
                  </div>
                ))}
              </div>

              <h2 className="info-section-heading">Teaching</h2>
              <div className="info-card teaching-card">
                {teaching.map((t) => (
                  <div className="teaching-item" key={t.school}>
                    <div className="teaching-role">{t.school}</div>
                    <div className="courses">{t.courses}</div>
                  </div>
                ))}
              </div>

              <h2 className="info-section-heading">Core Capabilities</h2>
              <div className="info-card">
                <div className="skills-content">
                  {capabilities.map((c) => (
                    <div className="skill-item" key={c}>
                      {c}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
