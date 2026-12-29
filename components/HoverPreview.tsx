"use client";

import { useState } from "react";
import { createPortal } from "react-dom";

type Preview = { src: string; type: "image" | "video" };

// Underlined word that shows a small floating preview under the cursor on hover.
export default function HoverPreview({
  src,
  type = "image",
  children,
}: {
  src: string;
  type?: "image" | "video";
  children: React.ReactNode;
}) {
  const [preview, setPreview] = useState<Preview | null>(null);
  const [visible, setVisible] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const move = (e: React.MouseEvent) => setPos({ x: e.clientX, y: e.clientY });

  return (
    <>
      <span
        className="underlined"
        data-preview={src}
        data-preview-type={type}
        onMouseEnter={(e) => {
          setPreview({ src, type });
          move(e);
          setVisible(true);
        }}
        onMouseMove={move}
        onMouseLeave={() => setVisible(false)}
      >
        {children}
      </span>
      {preview &&
        createPortal(
          <div
            className={visible ? "hover-preview visible" : "hover-preview"}
            style={{ left: pos.x, top: pos.y }}
          >
            {preview.type === "video" ? (
              <video src={preview.src} muted loop autoPlay playsInline ref={(el) => { if (el) { el.muted = true; el.play().catch(() => {}); } }} />
            ) : (
              <img src={preview.src} alt="" />
            )}
          </div>,
          document.body,
        )}
    </>
  );
}
