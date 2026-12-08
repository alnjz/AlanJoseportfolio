"use client";

import React from "react";
import { PHILOSOPHY_QUOTE } from "@/lib/portfolio-data";
import { Reveal } from "./EditorialMotion";

export function PersonalPhilosophy() {
  return (
    <section
      id="personal-philosophy"
      aria-label="Personal Philosophy"
      className="border-b border-[#26364D] bg-[#0B1220]"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10 py-24 sm:py-32 text-center">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#48C6E5] mb-8">
            {PHILOSOPHY_QUOTE.heading}
          </p>

          <blockquote className="relative mx-auto max-w-3xl">
            <span
              className="block font-serif text-5xl sm:text-6xl leading-none text-[#3478F6]/45 select-none mb-2"
              aria-hidden="true"
            >
              &ldquo;
            </span>

            <p className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-normal tracking-tight text-[#F1F5F9] leading-[1.24]">
              {PHILOSOPHY_QUOTE.quote}
            </p>

            <footer className="mt-8 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-[#3478F6]/65" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#A8B6C9]">
                {PHILOSOPHY_QUOTE.author}
              </span>
              <span className="h-px w-8 bg-[#3478F6]/65" aria-hidden="true" />
            </footer>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
