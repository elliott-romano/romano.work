"use client";

import { useEffect, useRef } from "react";

type Props = React.VideoHTMLAttributes<HTMLVideoElement>;

// Muted, looping, inline autoplay video. React doesn't always put `muted` in the
// server HTML, and browsers only autoplay muted video, so set it here too.
export default function Video({ className, ...rest }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = true;
    el.play().catch(() => {});
  }, []);
  return (
    <video
      ref={ref}
      className={className}
      muted
      loop
      playsInline
      autoPlay
      controlsList="nodownload nofullscreen noremoteplayback"
      disablePictureInPicture
      {...rest}
    />
  );
}
