"use client";

import { useCallback, useState } from "react";
import type { Media, Project } from "@/lib/projects";
import Lightbox from "./Lightbox";
import Video from "./Video";

function ProjectItem({ project, onOpen }: { project: Project; onOpen: (m: Media) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="project-item" data-tags={project.tags}>
      <div className={open ? "project-content is-open" : "project-content"}>
        <p className="project-name" onClick={() => setOpen((o) => !o)}>
          {project.name}
        </p>
        <p className="project-description">{project.description}</p>
      </div>
      <div className={project.grid ? "project-visual media-grid" : "project-visual"}>
        {project.media.map((m) => (
          <figure
            key={m.src}
            className={m.portrait ? "media-item portrait" : "media-item"}
            data-caption={m.caption}
          >
            {m.type === "video" ? (
              <Video
                className="project-screenshot"
                src={m.src}
                style={{ cursor: "zoom-in" }}
                onClick={() => onOpen(m)}
              />
            ) : (
              <img
                className="project-image"
                src={m.src}
                alt={m.alt ?? ""}
                style={{ cursor: "zoom-in" }}
                onClick={() => onOpen(m)}
              />
            )}
          </figure>
        ))}
      </div>
    </article>
  );
}

export default function ProjectList({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Media | null>(null);
  const close = useCallback(() => setActive(null), []);
  return (
    <>
      <div className="projects-list">
        {projects.map((p) => (
          <ProjectItem key={p.name} project={p} onOpen={setActive} />
        ))}
      </div>
      <Lightbox media={active} onClose={close} />
    </>
  );
}
