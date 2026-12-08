"use client";

import React from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { EXPERIENCE_LIST } from "@/lib/portfolio-data";
import { Reveal, SectionHeading } from "./EditorialMotion";

export function Experience() {
  return (
    <section id="experience" className="border-b border-[#26364D] bg-[#101A2B]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20 sm:py-24 lg:py-28">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Industry Exposure"
            title="Professional Experience"
            description="Hands-on engineering experience applying real-time computer vision and machine learning inside a Flask backend environment."
          />
        </Reveal>

        <div className="relative pl-6 sm:pl-10 border-l border-[#3478F6]/40 space-y-12">
          {EXPERIENCE_LIST.map((exp, idx) => (
            <Reveal key={`${exp.company}-${idx}`} className="relative">
              {/* Timeline marker */}
              <span
                className="absolute -left-[29px] sm:-left-[45px] top-1.5 flex h-3.5 w-3.5 items-center justify-center border border-[#3478F6] bg-[#0B1220]"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 bg-[#48C6E5]" />
              </span>

              <div className="border border-[#26364D] bg-[#14233B]/75 p-6 sm:p-8 lg:p-10 shadow-lg shadow-black/20">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-6 mb-6 border-b border-[#26364D]">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#48C6E5] mb-2">
                      <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{exp.company}</span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#F1F5F9]">
                      {exp.role}
                    </h3>
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-2 font-mono text-xs text-[#A8B6C9]">
                    <span className="inline-flex items-center gap-1.5 text-[#F1F5F9]">
                      <Calendar className="w-3.5 h-3.5 text-[#3478F6]" aria-hidden="true" />
                      <span>{exp.duration}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#48C6E5]" aria-hidden="true" />
                      <span>{exp.location}</span>
                    </span>
                  </div>
                </div>

                <p className="text-base text-[#F1F5F9]/90 leading-relaxed mb-7 max-w-3xl">
                  {exp.description}
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-8">
                    <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-[#48C6E5] mb-4">
                      Responsibilities &amp; Contributions
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 border border-[#26364D] bg-[#0B1220]/80 p-3.5 text-sm text-[#F1F5F9]/88 leading-relaxed"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-[#3478F6] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-4 border border-[#26364D] bg-[#0B1220]/85 p-5">
                    <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-[#48C6E5] mb-3">
                      Environment &amp; Focus
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#26364D] bg-[#14233B] px-3 py-1.5 font-mono text-[11px] text-[#A8B6C9]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
