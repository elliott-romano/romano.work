"use client";

import { useEffect, useState } from "react";

// Local time and city name of the visitor, updated every second.
export default function Clock() {
  const [text, setText] = useState("");
  useEffect(() => {
    const tzName = (Intl.DateTimeFormat().resolvedOptions().timeZone || "")
      .split("/")
      .pop()!
      .replace(/_/g, " ");
    const tick = () => {
      const time = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      setText(tzName ? `${time} ${tzName}` : time);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="footer-clock" data-clock suppressHydrationWarning>
      {text}
    </div>
  );
}
