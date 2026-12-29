"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { Media } from "@/lib/projects";

// Full-screen view of an image or video. Click outside, the × button or Escape closes it.
export default function Lightbox({ media, onClose }: { media: Media | null; onClose: () => void }) {
  const open = media !== null;
  // Render into <body> so the fade-in transform on <main> can't trap the fixed overlay.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <div
      id="lightbox"
      className={open ? "lightbox-overlay" : "lightbox-overlay hidden"}
      aria-hidden={open ? "false" : "true"}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button className="lightbox-close" aria-label="Close" onClick={onClose}>
        ×
      </button>
      <div className="lightbox-content">
        {media?.type === "video" && (
          <video
            key={media.src}
            src={media.src}
            muted
            loop
            playsInline
            autoPlay
            controlsList="nodownload nofullscreen noremoteplayback"
            disablePictureInPicture
            ref={(el) => {
              if (el) {
                el.muted = true;
                el.play().catch(() => {});
              }
            }}
          />
        )}
        {media?.type === "image" && <img key={media.src} src={media.src} alt={media.alt ?? ""} />}
      </div>
    </div>,
    document.body,
  );
}
