"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  X,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/lib/portfolio-data";
import { Reveal, SectionHeading } from "./EditorialMotion";
import { ProjectVisual } from "./ProjectVisual";

type ProjectFilter = "all" | "ai" | "web";

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  const filteredProjects = PROJECTS.filter((project) => {
    if (filter === "all") return true;
    if (filter === "ai") return project.status === "Completed";
    return project.status === "In Development";
  });

  return (
    <section
      id="projects"
      className="border-b border-[#26364D] bg-[#101A2B]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20 sm:py-24 lg:py-28">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Selected Works"
            title="Featured Projects"
            description="Completed AI and Python engineering systems alongside evolving full-stack web platform concepts."
          />
        </Reveal>

        {/* Filter Controls */}
        <Reveal className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by domain"
          >
            {[
              { id: "all", label: "All Projects (05)" },
              { id: "ai", label: "AI, CV & Python (03)" },
              { id: "web", label: "Web Platforms In Dev (02)" },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id as ProjectFilter)}
                  className={`px-4 py-2 font-mono text-[11px] uppercase tracking-[0.15em] transition-colors cursor-pointer ${
                    active
                      ? "bg-[#3478F6] text-[#F1F5F9]"
                      : "border border-[#26364D] bg-[#14233B] text-[#A8B6C9] hover:text-[#F1F5F9] hover:border-[#3478F6]/60"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <p className="font-mono text-[11px] text-[#A8B6C9]">
            Select any project to inspect architecture &amp; documentation
          </p>
        </Reveal>

        {/* Project Cards */}
        <div className="space-y-8">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.05}>
              <article className="group border border-[#26364D] bg-[#14233B]/75 shadow-lg shadow-black/20 transition-colors duration-300 hover:border-[#3478F6]/60">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left Visual Column */}
                  <div className="lg:col-span-5 p-5 sm:p-6 lg:border-r border-b lg:border-b-0 border-[#26364D] bg-[#0B1220]/65 flex flex-col justify-between gap-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs tracking-[0.2em] text-[#48C6E5]">
                        PROJECT {project.number}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ${
                          project.status === "Completed"
                            ? "border border-[#3478F6]/45 bg-[#101A2B] text-[#48C6E5]"
                            : "border border-dashed border-[#48C6E5]/50 bg-[#0B1220] text-[#F1F5F9]"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            project.status === "Completed"
                              ? "bg-[#3478F6]"
                              : "border border-[#48C6E5]"
                          }`}
                          aria-hidden="true"
                        />
                        {project.status}
                      </span>
                    </div>

                    <ProjectVisual
                      type={project.visualType}
                      caption={project.visualCaption}
                      compact
                    />

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#26364D] bg-[#101A2B] px-2.5 py-1 font-mono text-[11px] text-[#A8B6C9]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Content Column */}
                  <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A8B6C9] mb-2">
                        {project.category}
                      </p>

                      <h3 className="font-serif text-2xl sm:text-3xl text-[#F1F5F9] leading-snug mb-2">
                        {project.title}
                      </h3>

                      {project.tagline ? (
                        <p className="font-serif text-base text-[#48C6E5] mb-4">
                          &ldquo;{project.tagline}&rdquo;
                        </p>
                      ) : null}

                      <p className="text-sm sm:text-base text-[#F1F5F9]/88 leading-relaxed mb-6">
                        {project.overview}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-[#26364D]">
                        <div>
                          <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#48C6E5] mb-2.5">
                            Problem &amp; Purpose
                          </h4>
                          <p className="text-xs sm:text-sm text-[#A8B6C9] leading-relaxed">
                            {project.problemStatement}
                          </p>
                        </div>

                        <div>
                          <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#48C6E5] mb-2.5">
                            Key Features
                          </h4>
                          <ul className="space-y-1.5 text-xs sm:text-sm text-[#F1F5F9]/88">
                            {project.features.slice(0, 5).map((feat) => (
                              <li key={feat} className="flex items-start gap-2">
                                <CheckCircle2
                                  className="w-3.5 h-3.5 text-[#3478F6] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{feat}</span>
                              </li>
                            ))}
                            {project.features.length > 5 ? (
                              <li className="font-mono text-[11px] text-[#A8B6C9] pl-5">
                                +{project.features.length - 5} more in full view
                              </li>
                            ) : null}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="pt-5 border-t border-[#26364D] flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-2 bg-[#3478F6] px-4 py-2.5 text-xs font-mono uppercase tracking-[0.14em] text-[#F1F5F9] transition-colors hover:bg-[#2563EB] cursor-pointer"
                        >
                          <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Inspect Details</span>
                        </button>

                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-2 border border-[#26364D] bg-[#0B1220] px-4 py-2.5 text-xs font-mono uppercase tracking-[0.14em] text-[#F1F5F9] transition-colors hover:border-[#3478F6] hover:bg-[#101A2B]"
                        >
                          <span>Case Study Page</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#48C6E5]" aria-hidden="true" />
                        </Link>
                      </div>

                      <a
                        href={project.githubProfileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A8B6C9] transition-colors hover:text-[#48C6E5]"
                      >
                        <span>GitHub Profile</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Detailed Project Modal */}
      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050912]/85 backdrop-blur-sm p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.99 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-[#26364D] bg-[#0B1220] text-[#F1F5F9] shadow-2xl"
            >
              {/* Modal Header */}
              <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#26364D] bg-[#101A2B]/95 backdrop-blur-md px-6 py-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs tracking-[0.2em] text-[#48C6E5]">
                    PROJECT {selectedProject.number}
                  </span>
                  <span className="text-[#26364D]">|</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A8B6C9]">
                    {selectedProject.statusDetail}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex h-8 w-8 items-center justify-center border border-[#26364D] bg-[#14233B] text-[#F1F5F9] transition-colors hover:border-[#3478F6] cursor-pointer"
                  aria-label="Close project details"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 space-y-8">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#48C6E5] mb-2">
                    {selectedProject.category}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="font-serif text-3xl sm:text-4xl text-[#F1F5F9] leading-tight mb-2"
                  >
                    {selectedProject.title}
                  </h3>
                  {selectedProject.tagline ? (
                    <p className="font-serif text-lg text-[#48C6E5]">
                      {selectedProject.tagline}
                    </p>
                  ) : null}
                </div>

                <ProjectVisual
                  type={selectedProject.visualType}
                  caption={selectedProject.visualCaption}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="border border-[#26364D] bg-[#14233B]/70 p-5">
                    <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[#48C6E5] mb-2.5">
                      Overview
                    </h4>
                    <p className="text-sm text-[#F1F5F9]/90 leading-relaxed">
                      {selectedProject.overview}
                    </p>
                  </div>

                  <div className="border border-[#26364D] bg-[#14233B]/70 p-5">
                    <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[#48C6E5] mb-2.5">
                      Problem Statement
                    </h4>
                    <p className="text-sm text-[#A8B6C9] leading-relaxed">
                      {selectedProject.problemStatement}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[#48C6E5] mb-3">
                      Project Objectives
                    </h4>
                    <ul className="space-y-2 text-sm text-[#F1F5F9]/88">
                      {selectedProject.objectives.map((obj) => (
                        <li key={obj} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-[#3478F6] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[#48C6E5] mb-3">
                      {selectedProject.slug === "eventhub"
                        ? "Core Planned MVP Features"
                        : "Key Features"}
                    </h4>
                    <ul className="space-y-2 text-sm text-[#F1F5F9]/88">
                      {selectedProject.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="w-4 h-4 text-[#3478F6] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {selectedProject.plannedSections ? (
                  <div className="border border-[#26364D] bg-[#101A2B] p-5">
                    <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[#48C6E5] mb-3">
                      Planned Content Sections
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.plannedSections.map((sec) => (
                        <span
                          key={sec}
                          className="border border-[#26364D] bg-[#14233B] px-3 py-1 text-xs text-[#F1F5F9]"
                        >
                          {sec}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}

                <div className="border-t border-[#26364D] pt-6 space-y-4">
                  <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[#48C6E5]">
                    Development Approach &amp; Implementation
                  </h4>
                  <p className="text-sm text-[#A8B6C9] leading-relaxed">
                    {selectedProject.developmentApproach}
                  </p>
                  <div className="border border-[#26364D] bg-[#14233B]/70 p-5">
                    <h5 className="font-serif text-lg text-[#F1F5F9] mb-2">
                      {selectedProject.technicalDeepDiveTitle}
                    </h5>
                    <p className="text-sm text-[#F1F5F9]/88 leading-relaxed">
                      {selectedProject.technicalDeepDive}
                    </p>
                  </div>
                </div>

                {selectedProject.futureRoadmapNote ? (
                  <div className="border border-dashed border-[#48C6E5]/45 bg-[#101A2B] p-4">
                    <p className="text-xs text-[#A8B6C9] leading-relaxed">
                      {selectedProject.futureRoadmapNote}
                    </p>
                  </div>
                ) : null}

                <div className="border-t border-[#26364D] pt-6 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] text-[#A8B6C9]">
                      {selectedProject.githubNote}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={selectedProject.githubProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[#26364D] bg-[#14233B] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#F1F5F9] transition-colors hover:border-[#3478F6]"
                    >
                      <span>GitHub (@alnjz)</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#48C6E5]" aria-hidden="true" />
                    </a>
                    <Link
                      href={`/projects/${selectedProject.slug}`}
                      onClick={() => setSelectedProject(null)}
                      className="inline-flex items-center gap-2 bg-[#3478F6] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#F1F5F9] transition-colors hover:bg-[#2563EB]"
                    >
                      <span>Open Full Page</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
