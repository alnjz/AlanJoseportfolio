import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { PROJECTS, SITE_IDENTITY } from "@/lib/portfolio-data";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectVisual } from "@/components/ProjectVisual";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: `Project Not Found | ${SITE_IDENTITY.name}`,
    };
  }

  return {
    title: `${project.shortTitle} | ${SITE_IDENTITY.name}`,
    description: project.overview,
    openGraph: {
      title: `${project.title} — ${SITE_IDENTITY.name}`,
      description: project.overview,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = PROJECTS[currentIndex];
  const prevProject =
    currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject =
    currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#0B1220] text-[#F1F5F9]">
        <article className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10 py-14 sm:py-20">
          {/* Breadcrumb */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#26364D]">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#A8B6C9] transition-colors hover:text-[#48C6E5]"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Projects</span>
            </Link>

            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#48C6E5]">
              PROJECT {project.number} · {project.status}
            </span>
          </div>

          {/* Header */}
          <header className="mb-10 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#A8B6C9]">
              {project.category}
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl text-[#F1F5F9] leading-[1.12]">
              {project.title}
            </h1>
            {project.tagline ? (
              <p className="font-serif text-xl text-[#48C6E5]">
                &ldquo;{project.tagline}&rdquo;
              </p>
            ) : null}
            <p className="text-base sm:text-lg text-[#F1F5F9]/90 leading-relaxed pt-2 max-w-3xl">
              {project.overview}
            </p>
          </header>

          {/* Visual Schematic */}
          <div className="mb-12">
            <ProjectVisual
              type={project.visualType}
              caption={project.visualCaption}
            />
          </div>

          {/* Metadata Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12 border border-[#26364D] bg-[#14233B]/75 p-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A8B6C9] mb-1">
                Development Status
              </p>
              <p className="text-sm text-[#F1F5F9]">{project.statusDetail}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A8B6C9] mb-1">
                Technologies
              </p>
              <p className="text-sm text-[#F1F5F9]">
                {project.technologies.join(", ")}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A8B6C9] mb-1">
                Repository Access
              </p>
              <a
                href={project.githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-[#48C6E5] hover:underline"
              >
                <span>github.com/alnjz</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Problem & Objectives */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <section className="border border-[#26364D] bg-[#101A2B] p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#48C6E5] mb-3">
                Problem Statement
              </h2>
              <p className="text-sm sm:text-base text-[#A8B6C9] leading-relaxed">
                {project.problemStatement}
              </p>
            </section>

            <section className="border border-[#26364D] bg-[#101A2B] p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#48C6E5] mb-3">
                Project Objectives
              </h2>
              <ul className="space-y-2.5 text-sm text-[#F1F5F9]/90">
                {project.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[#3478F6] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Features & Practical Applications */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <section className="border border-[#26364D] bg-[#14233B]/70 p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#48C6E5] mb-4">
                {project.slug === "eventhub"
                  ? "Core Planned MVP Features"
                  : "Features & Capabilities"}
              </h2>
              <ul className="space-y-2.5 text-sm text-[#F1F5F9]/90">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#3478F6] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="border border-[#26364D] bg-[#14233B]/70 p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#48C6E5] mb-4">
                Practical Applications
              </h2>
              <ul className="space-y-2.5 text-sm text-[#A8B6C9]">
                {project.practicalApplications.map((app) => (
                  <li key={app} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[#48C6E5]/75 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Planned Sections for Nexora */}
          {project.plannedSections ? (
            <section className="mb-12 border border-[#26364D] bg-[#101A2B] p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#48C6E5] mb-4">
                Planned Content Sections
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {project.plannedSections.map((section) => (
                  <div
                    key={section}
                    className="border border-[#26364D] bg-[#14233B] px-3 py-2.5 text-xs text-[#F1F5F9]"
                  >
                    {section}
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {/* Development Approach & Deep Dive */}
          <section className="space-y-6 border-t border-[#26364D] pt-10 mb-12">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#48C6E5] mb-3">
                Development Approach
              </h2>
              <p className="text-sm sm:text-base text-[#A8B6C9] leading-relaxed">
                {project.developmentApproach}
              </p>
            </div>

            <div className="border border-[#26364D] bg-[#14233B]/75 p-6 sm:p-7">
              <h2 className="font-serif text-2xl text-[#F1F5F9] mb-3">
                {project.technicalDeepDiveTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#F1F5F9]/88 leading-relaxed">
                {project.technicalDeepDive}
              </p>
            </div>

            {project.futureRoadmapNote ? (
              <div className="border border-dashed border-[#48C6E5]/45 bg-[#101A2B] p-5">
                <p className="text-xs sm:text-sm text-[#A8B6C9] leading-relaxed">
                  {project.futureRoadmapNote}
                </p>
              </div>
            ) : null}
          </section>

          {/* Previous / Next Navigation */}
          <nav
            aria-label="Project pagination"
            className="border-t border-[#26364D] pt-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="group border border-[#26364D] bg-[#14233B]/65 p-5 transition-colors hover:border-[#3478F6]"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A8B6C9] mb-1.5">
                  <ArrowLeft className="w-3 h-3" aria-hidden="true" />
                  <span>Previous Project</span>
                </span>
                <p className="font-serif text-lg text-[#F1F5F9] group-hover:text-[#48C6E5] transition-colors">
                  {prevProject.shortTitle}
                </p>
              </Link>
            ) : (
              <div />
            )}

            {nextProject ? (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group border border-[#26364D] bg-[#14233B]/65 p-5 text-left sm:text-right transition-colors hover:border-[#3478F6]"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A8B6C9] mb-1.5">
                  <span>Next Project</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
                <p className="font-serif text-lg text-[#F1F5F9] group-hover:text-[#48C6E5] transition-colors">
                  {nextProject.shortTitle}
                </p>
              </Link>
            ) : (
              <div />
            )}
          </nav>
        </article>
      </main>
      <Footer />
    </>
  );
}
