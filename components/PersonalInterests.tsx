"use client";

import React from "react";
import Image from "next/image";
import { Compass, Cpu, Rocket } from "lucide-react";
import { PERSONAL_INTERESTS, SITE_IDENTITY } from "@/lib/portfolio-data";
import { Reveal, SectionHeading } from "./EditorialMotion";

export function PersonalInterests() {
  const techArea = PERSONAL_INTERESTS.find((a) => a.id === "tech-explorer");
  const travelArea = PERSONAL_INTERESTS.find(
    (a) => a.id === "travel-exploration"
  );
  const visionArea = PERSONAL_INTERESTS.find(
    (a) => a.id === "entrepreneurship-vision"
  );

  return (
    <section
      id="beyond-technology"
      className="border-b border-[#26364D] bg-[#101A2B]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20 sm:py-24 lg:py-28">
        <Reveal>
          <SectionHeading
            index="07"
            eyebrow="Perspective & Ambition"
            title="Beyond Technology"
            description="Curiosity across emerging systems, travel, and the long-term goal of building an enduring technology company."
          />
        </Reveal>

        {/* Featured Editorial Travel Feature */}
        {travelArea ? (
          <Reveal className="mb-8">
            <article className="border border-[#26364D] bg-[#14233B]/75 p-6 sm:p-8 lg:p-10 shadow-lg shadow-black/20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Text Column */}
                <div className="lg:col-span-5 space-y-5">
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#26364D]">
                    <span className="font-mono text-xs tracking-[0.2em] text-[#48C6E5]">
                      {travelArea.index} / TRAVEL FEATURE
                    </span>
                    <Compass
                      className="w-4 h-4 text-[#3478F6]"
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A8B6C9] mb-2">
                      {travelArea.subtitle}
                    </p>
                    <h3 className="font-serif text-3xl sm:text-4xl text-[#F1F5F9] leading-tight">
                      {travelArea.title}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-[#F1F5F9]/88 leading-relaxed">
                    {travelArea.description}
                  </p>

                  <div className="pt-4 border-t border-[#26364D]">
                    <ul className="flex flex-wrap gap-x-5 gap-y-2">
                      {travelArea.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 font-mono text-[11px] text-[#A8B6C9]"
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[#3478F6]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Landscape Editorial Photograph Frame */}
                <div className="lg:col-span-7">
                  <figure className="border border-[#26364D] bg-[#0B1220] p-2.5 sm:p-3">
                    <div className="relative aspect-[4/3] w-full bg-[#080E1A] border border-[#26364D] overflow-hidden">
                      <Image
                        src={SITE_IDENTITY.travelPhotoPath}
                        alt="Two glasses of tea resting on a motorcycle seat overlooking misty green mountain scenery"
                        fill
                        sizes="(max-width: 1024px) 100vw, 560px"
                        className="object-contain p-3 sm:p-5"
                      />
                    </div>
                    <figcaption className="pt-3 pb-1 px-1 flex items-center justify-between gap-4">
                      <span className="font-serif text-sm text-[#48C6E5]">
                        On the Road Again.
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A8B6C9]">
                        Personal Travel Feature
                      </span>
                    </figcaption>
                  </figure>
                </div>
              </div>
            </article>
          </Reveal>
        ) : null}

        {/* Remaining Two Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[techArea, visionArea]
            .filter((a): a is NonNullable<typeof a> => Boolean(a))
            .map((area, idx) => {
              const Icon = area.id === "tech-explorer" ? Cpu : Rocket;
              return (
                <Reveal
                  key={area.id}
                  delay={idx * 0.08}
                  className="border border-[#26364D] bg-[#14233B]/70 p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors hover:border-[#3478F6]/60"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#26364D]">
                      <span className="font-mono text-xs tracking-[0.2em] text-[#48C6E5]">
                        {area.index}
                      </span>
                      <Icon
                        className="w-4 h-4 text-[#3478F6]"
                        aria-hidden="true"
                      />
                    </div>

                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#A8B6C9] mb-1.5">
                        {area.subtitle}
                      </p>
                      <h3 className="font-serif text-2xl text-[#F1F5F9]">
                        {area.title}
                      </h3>
                    </div>

                    <p className="text-sm text-[#F1F5F9]/88 leading-relaxed">
                      {area.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#26364D]">
                    <ul className="space-y-1.5">
                      {area.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 font-mono text-[11px] text-[#A8B6C9]"
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[#48C6E5]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
        </div>

        {/* Dedicated Editorial Ambition Statement */}
        <Reveal delay={0.14} className="mt-8">
          <div className="border border-[#26364D] bg-[#14233B]/75 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#48C6E5] mb-2">
                Long-Term Vision
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#F1F5F9]">
                Entrepreneurship &amp; Leadership
              </h3>
            </div>
            <div className="lg:col-span-8 lg:border-l border-[#26364D] lg:pl-8">
              <p className="font-serif text-lg sm:text-xl text-[#F1F5F9]/92 leading-relaxed">
                &ldquo;To establish and lead a technology company dedicated to building reliable, intelligent products and practical solutions that create meaningful value and lasting opportunities.&rdquo;
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
