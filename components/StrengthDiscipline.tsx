"use client";

import React from "react";
import Image from "next/image";
import { Reveal, SectionHeading } from "./EditorialMotion";

export function StrengthDiscipline() {
  return (
    <section
      id="strength-and-discipline"
      className="border-b border-[#26364D] bg-[#101A2B]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20 sm:py-24 lg:py-28">
        <Reveal>
          <SectionHeading
            index="DISCIPLINE"
            eyebrow="Personal Commitment"
            title="Strength & Discipline"
            description="Building strength. Maintaining discipline."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="border border-[#26364D] bg-[#14233B]/75 p-6 sm:p-8 lg:p-10 shadow-lg shadow-black/20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Prominent Editorial Fitness Photograph */}
              <div className="lg:col-span-6">
                <div className="border border-[#26364D] bg-[#0B1220] p-2.5 sm:p-3">
                  <div className="relative aspect-square w-full overflow-hidden bg-[#080E1A]">
                    <Image
                      src="/images/alan-fitness.jpg"
                      alt="Alan Jose during gym strength training"
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 560px"
                      className="object-cover object-[50%_28%]"
                    />
                  </div>
                </div>
              </div>

              {/* Balanced Editorial Description & Minimal Footer */}
              <div className="lg:col-span-6 space-y-6">
                <div className="h-px w-12 bg-[#3478F6]/75" aria-hidden="true" />

                <h3 className="font-serif text-2xl sm:text-3xl text-[#F1F5F9] leading-snug">
                  Building strength. Maintaining discipline.
                </h3>

                <p className="text-base sm:text-[1.0625rem] text-[#F1F5F9]/88 leading-[1.8]">
                  Fitness is an important part of my personal development. I value the discipline, consistency and commitment involved in maintaining a healthy and active lifestyle. For me, training is not simply about physical appearance, but also about developing patience, self-control and a consistent approach to improvement.
                </p>

                <div className="pt-6 border-t border-[#26364D]">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#48C6E5]">
                    CONSISTENCY · DISCIPLINE · PROGRESS
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
