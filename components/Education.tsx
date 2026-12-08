"use client";

import React from "react";
import { GraduationCap, MapPin, Calendar, CheckCircle2 } from "lucide-react";
import { EDUCATION_LIST } from "@/lib/portfolio-data";
import { Reveal, SectionHeading } from "./EditorialMotion";

export function Education() {
  return (
    <section
      id="education"
      className="border-b border-[#26364D] bg-[#101A2B]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20 sm:py-24 lg:py-28">
        <Reveal>
          <SectionHeading
            index="05"
            eyebrow="Academic Foundation"
            title="Education"
            description="Formal academic training in computer applications and computer science."
          />
        </Reveal>

        <div className="relative pl-6 sm:pl-10 border-l border-[#3478F6]/40 space-y-8">
          {EDUCATION_LIST.map((edu, idx) => (
            <Reveal key={edu.degree} delay={idx * 0.08} className="relative">
              <span
                className="absolute -left-[29px] sm:-left-[45px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#3478F6] bg-[#0B1220]"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#48C6E5]" />
              </span>

              <div className="border border-[#26364D] bg-[#14233B]/75 p-6 sm:p-8 transition-colors hover:border-[#3478F6]/60">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-8 space-y-2.5">
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#48C6E5]">
                      <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {edu.stream
                          ? `Stream: ${edu.stream}`
                          : "Undergraduate Degree"}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl text-[#F1F5F9]">
                      {edu.degree}
                    </h3>

                    <p className="text-base text-[#F1F5F9]/85">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="lg:col-span-4 flex flex-col lg:items-end gap-2.5 text-sm">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A8B6C9]">
                      <Calendar className="w-3.5 h-3.5 text-[#3478F6]" aria-hidden="true" />
                      <span>{edu.duration}</span>
                    </span>

                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A8B6C9]">
                      <MapPin className="w-3.5 h-3.5 text-[#48C6E5]" aria-hidden="true" />
                      <span>{edu.location}</span>
                    </span>

                    <div className="mt-1 inline-flex items-center gap-2 border border-[#3478F6]/45 bg-[#0B1220] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F1F5F9]">
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-[#48C6E5]"
                        aria-hidden="true"
                      />
                      <span>
                        {edu.statusLabel}: {edu.statusValue}
                      </span>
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
