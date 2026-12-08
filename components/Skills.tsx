"use client";

import React, { useState } from "react";
import { SKILL_CATEGORIES } from "@/lib/portfolio-data";
import { Reveal, SectionHeading } from "./EditorialMotion";

type StageFilter = "all" | "applied" | "exploring";

export function Skills() {
  const [filter, setFilter] = useState<StageFilter>("all");

  return (
    <section id="skills" className="border-b border-[#26364D] bg-[#0B1220]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20 sm:py-24 lg:py-28">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Capabilities & Stack"
            title="Technical Skills"
            description="A transparent distinction between technologies applied in completed builds and frameworks actively being explored."
          />
        </Reveal>

        {/* Filter & Legend Bar */}
        <Reveal className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#26364D] bg-[#101A2B] p-4">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter skills by usage stage"
          >
            {[
              { id: "all", label: "All Technologies" },
              { id: "applied", label: "Applied in Projects" },
              { id: "exploring", label: "Currently Exploring" },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id as StageFilter)}
                  className={`px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    active
                      ? "bg-[#3478F6] text-[#F1F5F9]"
                      : "bg-[#14233B] text-[#A8B6C9] border border-[#26364D] hover:text-[#F1F5F9] hover:border-[#3478F6]/60"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-5 font-mono text-[11px] text-[#A8B6C9]">
            <span className="inline-flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full bg-[#3478F6]"
                aria-hidden="true"
              />
              <span>Applied in Projects</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full border border-[#48C6E5]"
                aria-hidden="true"
              />
              <span>Currently Exploring</span>
            </span>
          </div>
        </Reveal>

        {/* Categorised Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => {
            const visibleItems = category.items.filter((item) =>
              filter === "all" ? true : item.stage === filter
            );

            if (visibleItems.length === 0) return null;

            return (
              <Reveal
                key={category.id}
                delay={idx * 0.05}
                className={`border border-[#26364D] bg-[#14233B]/70 p-6 sm:p-7 flex flex-col justify-between transition-colors hover:border-[#3478F6]/45 ${
                  category.id === "ai-ml" ? "md:col-span-2" : ""
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-[#26364D]">
                    <div>
                      <span className="font-mono text-[11px] tracking-[0.2em] text-[#48C6E5] block mb-1.5">
                        CATEGORY {category.index}
                      </span>
                      <h3 className="font-serif text-2xl text-[#F1F5F9]">
                        {category.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] text-[#A8B6C9]">
                      {visibleItems.length}{" "}
                      {visibleItems.length === 1 ? "item" : "items"}
                    </span>
                  </div>

                  <p className="text-sm text-[#A8B6C9] mb-6 leading-relaxed">
                    {category.summary}
                  </p>

                  <div className="flex flex-wrap gap-2.5">
                    {visibleItems.map((item) => {
                      const isExploring = item.stage === "exploring";
                      return (
                        <div
                          key={`${category.id}-${item.name}`}
                          className={`group inline-flex items-center gap-2.5 px-3.5 py-2 transition-colors ${
                            isExploring
                              ? "border border-dashed border-[#48C6E5]/55 bg-[#0B1220]/70 text-[#F1F5F9]"
                              : "border border-[#26364D] bg-[#0B1220]/90 text-[#F1F5F9] hover:border-[#3478F6]/70"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                              isExploring
                                ? "border border-[#48C6E5]"
                                : "bg-[#3478F6]"
                            }`}
                            aria-hidden="true"
                          />
                          <span className="text-sm">{item.name}</span>
                          {item.note ? (
                            <span className="hidden sm:inline font-mono text-[10px] text-[#A8B6C9] border-l border-[#26364D] pl-2">
                              {item.note}
                            </span>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
