"use client";

import React from "react";
import Image from "next/image";
import { Download, MapPin, Compass, Target } from "lucide-react";
import {
  ABOUT_CONTENT,
  LANGUAGES,
  SITE_IDENTITY,
  SOFT_SKILLS,
} from "@/lib/portfolio-data";
import { Reveal, SectionHeading } from "./EditorialMotion";

export function About() {
  return (
    <section id="about" className="border-b border-[#26364D] bg-[#101A2B]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20 sm:py-24 lg:py-28">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="Profile & Background"
            title="About Me"
            description="Software developer focused on practical AI, Computer Vision, and structured web engineering."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Complementary profile column */}
          <Reveal className="lg:col-span-4 space-y-6">
            <div className="border border-[#26364D] bg-[#14233B]/80 p-5 shadow-lg shadow-black/20">
              <div className="relative aspect-square w-full overflow-hidden border border-[#26364D] mb-5 bg-[#0B1220]">
                <Image
                  src={SITE_IDENTITY.homePortraitPath}
                  alt="Alan Jose profile portrait"
                  fill
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="object-cover object-[50%_20%]"
                />
              </div>

              <dl className="space-y-3.5 text-sm">
                <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#26364D]">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#A8B6C9]">
                    Location
                  </dt>
                  <dd className="text-right text-[#F1F5F9] inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#48C6E5] shrink-0" aria-hidden="true" />
                    <span>{SITE_IDENTITY.location}</span>
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#26364D]">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#A8B6C9]">
                    Qualification
                  </dt>
                  <dd className="text-right text-[#F1F5F9]">
                    BCA Graduate
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#26364D]">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#A8B6C9]">
                    Status
                  </dt>
                  <dd className="text-right text-[#48C6E5]">
                    BCA Graduate · Fresher
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#A8B6C9]">
                    Primary Focus
                  </dt>
                  <dd className="text-right text-[#F1F5F9]">
                    AI, Computer Vision &amp; Web
                  </dd>
                </div>
              </dl>

              <a
                href={SITE_IDENTITY.cvPath}
                download={SITE_IDENTITY.cvFileName}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 border border-[#3478F6]/60 bg-[#0B1220] px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#F1F5F9] transition-colors hover:border-[#3478F6] hover:bg-[#3478F6]"
              >
                <Download className="w-3.5 h-3.5 text-[#48C6E5]" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
          </Reveal>

          {/* Biography and core pillars */}
          <Reveal delay={0.08} className="lg:col-span-8 space-y-10">
            <div className="space-y-5 text-base sm:text-[1.0625rem] leading-[1.78] text-[#F1F5F9]/92">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Career Objective & Interests / Values */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="border border-[#26364D] bg-[#14233B]/70 p-6">
                <div className="flex items-center gap-2.5 mb-3">
                  <Target className="w-4 h-4 text-[#48C6E5]" aria-hidden="true" />
                  <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#48C6E5]">
                    Career Objective
                  </h3>
                </div>
                <p className="text-sm text-[#A8B6C9] leading-relaxed">
                  {ABOUT_CONTENT.careerObjective}
                </p>
              </div>

              <div className="border border-[#26364D] bg-[#14233B]/70 p-6">
                <div className="flex items-center gap-2.5 mb-3">
                  <Compass className="w-4 h-4 text-[#48C6E5]" aria-hidden="true" />
                  <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#48C6E5]">
                    Professional Interests
                  </h3>
                </div>
                <ul className="space-y-2 text-sm text-[#F1F5F9]/90">
                  {ABOUT_CONTENT.interests.map((interest) => (
                    <li key={interest} className="flex items-center gap-2.5">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#3478F6] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{interest}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Personal Values */}
            <div className="border border-[#26364D] bg-[#14233B]/70 p-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#48C6E5] mb-4">
                Personal Values
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {ABOUT_CONTENT.values.map((value) => (
                  <span
                    key={value}
                    className="border border-[#26364D] bg-[#0B1220]/80 px-3.5 py-1.5 text-sm text-[#F1F5F9]"
                  >
                    {value}
                  </span>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className="border border-[#26364D] bg-[#14233B]/70 p-6">
              <div className="flex items-center justify-between gap-4 mb-5">
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#48C6E5]">
                  Languages
                </h3>
                <span className="font-mono text-[11px] text-[#A8B6C9]">
                  Multilingual Communication
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {LANGUAGES.map((lang) => (
                  <div
                    key={lang.name}
                    className="border-l-2 border-[#3478F6]/60 pl-3.5 py-1"
                  >
                    <p className="font-serif text-lg text-[#F1F5F9]">
                      {lang.name}
                    </p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#A8B6C9]">
                      {lang.proficiency}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Professional Strengths */}
        <Reveal delay={0.12} className="mt-16 pt-14 border-t border-[#26364D]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#48C6E5] mb-2">
                Working Principles
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#F1F5F9]">
                Professional Strengths
              </h3>
            </div>
            <p className="text-sm text-[#A8B6C9] max-w-md leading-relaxed">
              Personal and professional principles that guide my approach to work, learning and collaboration.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2">
            {SOFT_SKILLS.map((skill, idx) => (
              <div
                key={skill.title}
                className="border-t border-[#26364D] py-5 flex items-baseline gap-4"
              >
                <span className="font-mono text-[11px] tracking-[0.14em] text-[#48C6E5] shrink-0">
                  0{idx + 1}
                </span>
                <div>
                  <h4 className="font-serif text-lg text-[#F1F5F9] mb-1">
                    {skill.title}
                  </h4>
                  <p className="text-sm text-[#A8B6C9] leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
