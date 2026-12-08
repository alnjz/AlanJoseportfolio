import React from "react";
import { Github, Linkedin, Instagram } from "lucide-react";

interface SocialIconProps {
  name: "GitHub" | "LinkedIn" | "Instagram" | "Threads";
  className?: string;
}

export function ThreadsIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M19.25 12c0-4.55-3.04-7.75-7.3-7.75-4.4 0-7.7 3.38-7.7 7.75 0 4.55 3.3 7.75 7.82 7.75 2.55 0 4.6-.72 6.08-2.05" />
      <path d="M15.4 11.45c-.08-2.22-1.44-3.5-3.48-3.5-1.88 0-3.32 1.15-3.42 2.75" />
      <path d="M15.4 11.45c.1 2.75-1.26 4.65-3.5 4.65-1.66 0-2.85-.96-2.85-2.32 0-1.48 1.24-2.38 3.22-2.38 1.48 0 2.72.42 3.65 1.15.96.76 1.56 1.88 1.56 3.1 0 1.02-.32 1.88-.9 2.52" />
    </svg>
  );
}

export function SocialIcon({ name, className = "w-4 h-4" }: SocialIconProps) {
  switch (name) {
    case "GitHub":
      return <Github className={className} aria-hidden="true" />;
    case "LinkedIn":
      return <Linkedin className={className} aria-hidden="true" />;
    case "Instagram":
      return <Instagram className={className} aria-hidden="true" />;
    case "Threads":
      return <ThreadsIcon className={className} />;
  }
}
