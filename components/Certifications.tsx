"use client";

import React from "react";
import { Award, Clock } from "lucide-react";
import { CERTIFICATIONS_LIST } from "@/lib/portfolio-data";
import { Reveal, SectionHeading } from "./EditorialMotion";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="border-b border-[#26364D] bg-[#0B1220]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20 sm:py-24 lg:py-28">
        <Reveal>
          <SectionHeading
            index="06"
            eyebrow="Credentials & Training"
            title="Certifications"
            description="Structured technical certifications completed alongside undergraduate studies."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {CERTIFICATIONS_LIST.map((cert, idx) => (
            <Reveal
              key={cert.title}
              delay={idx * 0.08}
              className="border border-[#26364D] bg-[#14233B]/75 p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors hover:border-[#3478F6]/60"
            >
              <div>
                <div className="flex items-start justify-between gap-4 pb-5 mb-5 border-b border-[#26364D]">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#48C6E5] mb-2">
                      <Award className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{cert.organisation}</span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#F1F5F9]">
                      {cert.title}
                    </h3>
                  </div>

                  <span className="border border-[#26364D] bg-[#0B1220] px-3 py-1 font-mono text-xs text-[#48C6E5] shrink-0">
                    {cert.year}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-[#A8B6C9] leading-relaxed mb-6">
                  {cert.focus}
                </p>

                <dl className="grid grid-cols-2 gap-4 text-sm border border-[#26364D] bg-[#0B1220]/90 p-4">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#A8B6C9] mb-1">
                      Duration
                    </dt>
                    <dd className="inline-flex items-center gap-1.5 text-[#F1F5F9]">
                      <Clock className="w-3.5 h-3.5 text-[#3478F6]" aria-hidden="true" />
                      <span>{cert.duration}</span>
                    </dd>
                  </div>

                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#A8B6C9] mb-1">
                      Year Completed
                    </dt>
                    <dd className="text-[#F1F5F9]">{cert.year}</dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
