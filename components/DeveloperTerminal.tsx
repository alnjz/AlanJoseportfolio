"use client";

import React, { useEffect, useRef, useState } from "react";
import { RotateCcw, Terminal as TerminalIcon, CornerDownLeft } from "lucide-react";
import {
  CERTIFICATIONS_LIST,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  PROJECTS,
  SITE_IDENTITY,
  SKILL_CATEGORIES,
  SOCIAL_LINKS,
} from "@/lib/portfolio-data";
import { Reveal, SectionHeading } from "./EditorialMotion";

type CommandName =
  | "help"
  | "about"
  | "projects"
  | "skills"
  | "journey"
  | "contact"
  | "socials"
  | "clear";

interface TerminalLine {
  label?: string;
  text: string;
  href?: string;
  tone?: "default" | "accent" | "muted" | "error";
}

interface TerminalEntry {
  id: number;
  command?: string;
  lines: TerminalLine[];
}

const EXAMPLE_COMMANDS: CommandName[] = [
  "help",
  "about",
  "projects",
  "skills",
  "journey",
  "contact",
  "socials",
  "clear",
];

const INITIAL_ENTRY: TerminalEntry = {
  id: 0,
  lines: [
    {
      text: "Alan Jose — Simulated Portfolio Console (v1.0)",
      tone: "accent",
    },
    {
      text: 'Type a command below (e.g. "help") and press Enter, or select a command pill.',
      tone: "muted",
    },
  ],
};

function buildCommandOutput(rawInput: string): TerminalLine[] {
  const cmd = rawInput.trim().toLowerCase();

  switch (cmd) {
    case "help":
      return [
        { text: "Available portfolio commands:", tone: "accent" },
        { label: "help", text: "Display all available commands." },
        { label: "about", text: "Display Alan Jose's professional introduction." },
        { label: "projects", text: "List featured AI, Python, and Web projects." },
        { label: "skills", text: "Display categorised technical skills." },
        { label: "journey", text: "Show education, certifications, and internship timeline." },
        { label: "contact", text: "Display email, phone, location, and links." },
        { label: "socials", text: "Display GitHub, LinkedIn, Instagram, and Threads." },
        { label: "clear", text: "Clear the console output." },
      ];

    case "about":
      return [
        { text: `${SITE_IDENTITY.name} — ${SITE_IDENTITY.title}`, tone: "accent" },
        { label: "Location", text: SITE_IDENTITY.location },
        { label: "Qualification", text: "Bachelor of Computer Applications (BCA) Graduate" },
        {
          label: "Focus",
          text: SITE_IDENTITY.specialisations.join(" · "),
        },
        {
          text: "Aspiring Software Developer building practical solutions across Python, Computer Vision, NLP, and modern web technologies, with a long-term goal to establish and lead a technology company.",
          tone: "muted",
        },
      ];

    case "projects":
      return [
        { text: "Featured Projects (05):", tone: "accent" },
        ...PROJECTS.map((project) => ({
          label: `${project.number}. ${project.shortTitle}`,
          text: `[${project.status}] ${project.overview}`,
        })),
      ];

    case "skills":
      return [
        { text: "Technical Skills:", tone: "accent" },
        ...SKILL_CATEGORIES.map((category) => ({
          label: category.title,
          text: category.items
            .map((item) =>
              item.stage === "exploring" ? `${item.name} (exploring)` : item.name
            )
            .join(", "),
        })),
      ];

    case "journey": {
      const eduLines: TerminalLine[] = EDUCATION_LIST.map((edu) => ({
        label: edu.duration,
        text: `${edu.degree} — ${edu.institution} (${edu.statusValue})`,
      }));
      const certLines: TerminalLine[] = CERTIFICATIONS_LIST.map((cert) => ({
        label: cert.year,
        text: `Certification: ${cert.title} — ${cert.organisation} (${cert.duration})`,
      }));
      const expLines: TerminalLine[] = EXPERIENCE_LIST.map((exp) => ({
        label: exp.duration,
        text: `Internship: ${exp.role} at ${exp.company}, ${exp.location}`,
      }));

      return [
        { text: "Academic & Professional Timeline:", tone: "accent" },
        ...eduLines,
        ...certLines,
        ...expLines,
      ];
    }

    case "contact":
      return [
        { text: "Direct Contact & Profiles:", tone: "accent" },
        {
          label: "Email",
          text: SITE_IDENTITY.email,
          href: `mailto:${SITE_IDENTITY.email}`,
        },
        {
          label: "Phone",
          text: SITE_IDENTITY.phone,
          href: SITE_IDENTITY.phoneHref,
        },
        { label: "Location", text: SITE_IDENTITY.location },
        ...SOCIAL_LINKS.map((link) => ({
          label: link.name,
          text: link.href,
          href: link.href,
        })),
      ];

    case "socials":
      return [
        { text: "Social Media & Developer Profiles:", tone: "accent" },
        ...SOCIAL_LINKS.map((link) => ({
          label: link.name,
          text: `${link.handle} — ${link.href}`,
          href: link.href,
        })),
      ];

    default:
      return [
        {
          text: `Command not found: "${rawInput.trim()}". Type "help" to view supported commands.`,
          tone: "error",
        },
      ];
  }
}

export function DeveloperTerminal() {
  const [entries, setEntries] = useState<TerminalEntry[]>([INITIAL_ENTRY]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const outputRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextIdRef = useRef(1);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [entries]);

  const executeCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    const normalized = trimmed.toLowerCase();

    setHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);
    setInput("");

    if (normalized === "clear") {
      setEntries([]);
      return;
    }

    const lines = buildCommandOutput(trimmed);
    const id = nextIdRef.current++;
    setEntries((prev) => [
      ...prev,
      {
        id,
        command: trimmed,
        lines,
      },
    ]);
  };

  const resetTerminal = () => {
    setEntries([INITIAL_ENTRY]);
    setInput("");
    setHistoryIndex(-1);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    executeCommand(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      if (history.length === 0) return;
      e.preventDefault();
      const nextIdx =
        historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === "ArrowDown") {
      if (historyIndex === -1) return;
      e.preventDefault();
      if (historyIndex >= history.length - 1) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        const nextIdx = historyIndex + 1;
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      }
    }
  };

  return (
    <section
      id="developer-console"
      className="border-b border-[#26364D] bg-[#0B1220]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20 sm:py-24 lg:py-28">
        <Reveal>
          <SectionHeading
            index="CONSOLE"
            eyebrow="Interactive Profile"
            title="Developer Console"
            description="Explore my professional profile through a simple interactive terminal."
          />
        </Reveal>

        <Reveal delay={0.06}>
          <div className="border border-[#26364D] bg-[#080E1A] shadow-2xl shadow-black/35 overflow-hidden">
            {/* Terminal Title Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-[#26364D] bg-[#101A2B]">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#26364D]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3478F6]/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#48C6E5]/80" />
                </div>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A8B6C9]">
                  <TerminalIcon
                    className="w-3.5 h-3.5 text-[#48C6E5]"
                    aria-hidden="true"
                  />
                  <span>alan@portfolio:~</span>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => executeCommand("clear")}
                  className="border border-[#26364D] bg-[#14233B] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A8B6C9] transition-colors hover:border-[#3478F6] hover:text-[#F1F5F9] cursor-pointer"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={resetTerminal}
                  className="inline-flex items-center gap-1.5 border border-[#26364D] bg-[#14233B] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A8B6C9] transition-colors hover:border-[#3478F6] hover:text-[#F1F5F9] cursor-pointer"
                  aria-label="Reset terminal"
                >
                  <RotateCcw className="w-3 h-3 text-[#48C6E5]" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Clickable Quick Commands */}
            <div className="flex flex-wrap items-center gap-2 px-4 sm:px-5 py-3 border-b border-[#26364D] bg-[#0B1220]">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A8B6C9] mr-1">
                Commands:
              </span>
              {EXAMPLE_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => {
                    executeCommand(cmd);
                    inputRef.current?.focus();
                  }}
                  className="border border-[#26364D] bg-[#14233B]/85 px-2.5 py-1 font-mono text-[11px] text-[#F1F5F9] transition-colors hover:border-[#3478F6] hover:text-[#48C6E5] cursor-pointer"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Output Window */}
            <div
              ref={outputRef}
              onClick={() => inputRef.current?.focus()}
              className="p-4 sm:p-6 min-h-[260px] max-h-[400px] overflow-y-auto font-mono text-xs sm:text-[13px] leading-relaxed space-y-4 cursor-text"
              aria-live="polite"
            >
              {entries.length === 0 ? (
                <p className="text-[#A8B6C9]">
                  Console cleared. Type &ldquo;help&rdquo; or choose a command above.
                </p>
              ) : (
                entries.map((entry) => (
                  <div key={entry.id} className="space-y-1.5">
                    {entry.command ? (
                      <div className="flex items-center gap-2 text-[#F1F5F9]">
                        <span className="text-[#48C6E5] select-none">
                          alan@jose:~$
                        </span>
                        <span>{entry.command}</span>
                      </div>
                    ) : null}

                    <div className="space-y-1 pl-0 sm:pl-2">
                      {entry.lines.map((line, lineIdx) => {
                        const colorClass =
                          line.tone === "accent"
                            ? "text-[#48C6E5]"
                            : line.tone === "error"
                            ? "text-rose-300"
                            : line.tone === "muted"
                            ? "text-[#A8B6C9]"
                            : "text-[#F1F5F9]/92";

                        return (
                          <div
                            key={`${entry.id}-${lineIdx}`}
                            className={`flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-3 ${colorClass}`}
                          >
                            {line.label ? (
                              <span className="text-[#3478F6] shrink-0 sm:min-w-[165px]">
                                {line.label}:
                              </span>
                            ) : null}
                            {line.href ? (
                              <a
                                href={line.href}
                                target={
                                  line.href.startsWith("http")
                                    ? "_blank"
                                    : undefined
                                }
                                rel={
                                  line.href.startsWith("http")
                                    ? "noopener noreferrer"
                                    : undefined
                                }
                                onClick={(e) => e.stopPropagation()}
                                className="text-[#F1F5F9] underline decoration-[#3478F6]/60 underline-offset-4 hover:text-[#48C6E5] break-all"
                              >
                                {line.text}
                              </a>
                            ) : (
                              <span className="break-words">{line.text}</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Prompt Input Bar */}
            <form
              onSubmit={handleSubmit}
              className="flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-3 px-4 sm:px-6 py-3.5 border-t border-[#26364D] bg-[#101A2B]"
            >
              <label
                htmlFor="developer-terminal-input"
                className="font-mono text-xs sm:text-[13px] text-[#48C6E5] w-full sm:w-auto shrink-0 select-none"
              >
                alan@jose:~$
              </label>

              <div className="relative flex-1 flex items-center min-w-[160px]">
                <input
                  ref={inputRef}
                  id="developer-terminal-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="type a command (help, projects, skills...)"
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  aria-label="Developer console command input"
                  className="w-full bg-transparent font-mono text-xs sm:text-[13px] text-[#F1F5F9] placeholder:text-[#A8B6C9]/50 focus:outline-none caret-[#48C6E5]"
                />
                {!input ? (
                  <span
                    className="hidden sm:inline-block h-4 w-1.5 bg-[#3478F6] animate-pulse motion-reduce:animate-none shrink-0"
                    aria-hidden="true"
                  />
                ) : null}
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 border border-[#3478F6]/60 bg-[#3478F6] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F1F5F9] transition-colors hover:bg-[#2563EB] shrink-0 cursor-pointer"
              >
                <span>Run</span>
                <CornerDownLeft className="w-3 h-3" aria-hidden="true" />
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
