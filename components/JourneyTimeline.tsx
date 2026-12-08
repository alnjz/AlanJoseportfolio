"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Reveal, SectionHeading } from "./EditorialMotion";

interface JourneyMilestone {
  id: string;
  period: string;
  title: string;
  summary: string;
  details: string[];
  tag: string;
}

const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: "2023-bca-start",
    period: "2023",
    title: "Beginning of BCA",
    tag: "Academic Foundation",
    summary:
      "Started my Bachelor of Computer Applications at De Paul Institute of Science and Technology (DiSAT), Nilambur, under Calicut University.",
    details: [
      "Followed Higher Secondary Education in Computer Science at Little Flower EHSS, Nilambur (2023).",
      "Built core foundations in Python, Java, JavaScript, web fundamentals, and database systems (MySQL and MongoDB).",
    ],
  },
  {
    id: "2025-certifications",
    period: "2025",
    title: "Professional Certifications",
    tag: "Specialised Training",
    summary:
      "Completed training in AI with Machine Learning and Prompt Engineering through Edxera, Kochi.",
    details: [
      "AI with Machine Learning — Edxera, Kochi (120 Hours, 2025).",
      "Prompt Engineering — Edxera, Kochi (1 Month, 2025).",
    ],
  },
  {
    id: "2025-2026-internship",
    period: "2025–2026",
    title: "Internship and Practical Experience",
    tag: "Industry Exposure",
    summary:
      "Completed Software Development Internship at EDXERA, Kochi (1 December 2025 – 1 January 2026), gaining practical exposure to real-time Computer Vision and backend AI integration.",
    details: [
      "Assisted in optimising Python pipelines and developing low-latency machine learning modules within a collaborative Flask environment.",
      "Worked directly with real-time computer vision modules and practical software development workflows.",
    ],
  },
  {
    id: "2026-graduation",
    period: "2026",
    title: "BCA Graduation",
    tag: "Degree Completed",
    summary:
      "Successfully completed my Bachelor of Computer Applications degree (August 2023 – May 2026).",
    details: [
      "Completed applied academic software builds including AI Gatekeeper, AI Mood-Based Journaling System, and Python Voice Assistant.",
      "Graduated from De Paul Institute of Science and Technology (DiSAT), Nilambur, Kerala.",
    ],
  },
  {
    id: "present-exploration",
    period: "Present",
    title: "Software Development and Exploration",
    tag: "Ongoing Work",
    summary:
      "Continuing to develop software projects, improve programming skills, explore Artificial Intelligence and learn emerging technologies.",
    details: [
      "Architecting evolving web platform concepts including Nexora and EventHub with Next.js, React, TypeScript, and Tailwind CSS.",
      "Deepening engineering discipline across AI, Machine Learning, Computer Vision, and full-stack software development.",
    ],
  },
];

export function JourneyTimeline() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "2025-2026-internship": true,
  });

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const allExpanded = JOURNEY_MILESTONES.every((m) => Boolean(expandedIds[m.id]));

  const toggleAll = () => {
    const nextState: Record<string, boolean> = {};
    JOURNEY_MILESTONES.forEach((m) => {
      nextState[m.id] = !allExpanded;
    });
    setExpandedIds(nextState);
  };

  return (
    <section
      id="my-journey"
      className="border-b border-[#26364D] bg-[#0B1220]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20 sm:py-24 lg:py-28">
        <Reveal>
          <SectionHeading
            index="CHRONOLOGY"
            eyebrow="Academic & Engineering Path"
            title="My Journey"
            description="A timeline of my academic development, professional experience and continuous learning."
          />
        </Reveal>

        <div className="flex justify-end mb-8">
          <button
            type="button"
            onClick={toggleAll}
            className="border border-[#26364D] bg-[#14233B] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-[#A8B6C9] transition-colors hover:border-[#3478F6] hover:text-[#F1F5F9] cursor-pointer"
          >
            {allExpanded ? "Collapse All" : "Expand All Details"}
          </button>
        </div>

        <div className="relative pl-6 sm:pl-10 border-l border-[#3478F6]/40 space-y-6">
          {JOURNEY_MILESTONES.map((item, idx) => {
            const isOpen = Boolean(expandedIds[item.id]);
            return (
              <Reveal key={item.id} delay={idx * 0.05} className="relative">
                {/* Timeline node */}
                <span
                  className={`absolute -left-[29px] sm:-left-[45px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border transition-colors ${
                    isOpen
                      ? "border-[#48C6E5] bg-[#3478F6]"
                      : "border-[#3478F6]/70 bg-[#0B1220]"
                  }`}
                  aria-hidden="true"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isOpen ? "bg-[#F1F5F9]" : "bg-[#48C6E5]"
                    }`}
                  />
                </span>

                <div className="border border-[#26364D] bg-[#14233B]/70 transition-colors hover:border-[#3478F6]/60">
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`journey-details-${item.id}`}
                    className="w-full text-left p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-xs tracking-[0.18em] text-[#48C6E5]">
                          {item.period}
                        </span>
                        <span className="text-[#26364D]">|</span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A8B6C9]">
                          {item.tag}
                        </span>
                      </div>

                      <h3 className="font-serif text-xl sm:text-2xl text-[#F1F5F9]">
                        {item.title}
                      </h3>

                      <p className="text-sm sm:text-base text-[#A8B6C9] leading-relaxed max-w-3xl">
                        {item.summary}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#48C6E5] shrink-0 self-start sm:self-center">
                      <span>{isOpen ? "Less" : "Details"}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={`journey-details-${item.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-7 pb-6 pt-4 border-t border-[#26364D] bg-[#101A2B]/80">
                          <ul className="space-y-2 text-sm text-[#F1F5F9]/88">
                            {item.details.map((detail) => (
                              <li key={detail} className="flex items-start gap-2.5">
                                <span
                                  className="mt-2 h-1.5 w-1.5 rounded-full bg-[#3478F6] shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
