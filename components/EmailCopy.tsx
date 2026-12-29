"use client";

import { useState } from "react";

// "Email — Copy" button that copies the address to the clipboard.
export default function EmailCopy({ email }: { email: string }) {
  const [label, setLabel] = useState("Copy");

  const done = () => {
    setLabel("Copied!");
    setTimeout(() => setLabel("Copy"), 2000);
  };

  const fallback = () => {
    const ta = document.createElement("textarea");
    ta.value = email;
    ta.style.position = "fixed";
    ta.style.left = "-999999px";
    ta.style.top = "-999999px";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      if (document.execCommand("copy")) done();
      else alert("Copy failed. Please copy manually: " + email);
    } catch {
      alert("Copy failed. Please copy manually: " + email);
    }
    document.body.removeChild(ta);
  };

  return (
    <button
      className="email-copy"
      data-email={email}
      onClick={(e) => {
        e.preventDefault();
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(email).then(done, fallback);
        } else {
          fallback();
        }
      }}
    >
      <span>Email</span>{" "}
      <span className="copy-text">{label}</span>
    </button>
  );
}
