"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, Download, MapPin } from "lucide-react";
import { HERO_CONTENT, SITE_IDENTITY, SOCIAL_LINKS } from "@/lib/portfolio-data";
import { SocialIcon } from "./SocialIcons";

const heroSocials = SOCIAL_LINKS.filter((s) =>
  ["GitHub", "LinkedIn", "Instagram"].includes(s.name)
);

export function Hero() {
  return (
    <section
      id="home"
      className="relative border-b border-[#26364D] bg-[#0B1220] overflow-hidden"
    >
      {/* Restrained midnight ambient depth */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(52,120,246,0.09),transparent_55%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24">
        {/* Top editorial meta rule */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-10 border-b border-[#26364D]"
        >
          <blockquote className="border-l-2 border-[#3478F6]/70 pl-4 max-w-2xl">
            <p className="font-serif font-normal tracking-tight text-base sm:text-lg text-[#F1F5F9] leading-relaxed">
              <span className="text-[#48C6E5]/75 mr-1" aria-hidden="true">
                &ldquo;
              </span>
              {HERO_CONTENT.quote}
              <span className="text-[#48C6E5]/75 ml-1" aria-hidden="true">
                &rdquo;
              </span>
            </p>
            <footer className="mt-2 flex items-center gap-2.5">
              <span className="h-px w-6 bg-[#3478F6]/70" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A8B6C9]">
                {HERO_CONTENT.quoteAuthor}
              </span>
            </footer>
          </blockquote>

          <div className="flex flex-wrap items-center gap-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A8B6C9] shrink-0">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#48C6E5]" aria-hidden="true" />
              {SITE_IDENTITY.location}
            </span>
            <span className="hidden sm:inline text-[#26364D]">|</span>
            <span className="hidden sm:inline">{SITE_IDENTITY.statusLine}</span>
          </div>
        </motion.div>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col"
          >
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#48C6E5] mb-4">
              {HERO_CONTENT.role}
            </p>

            <h1 className="font-serif text-[2.75rem] sm:text-6xl lg:text-7xl xl:text-[5.25rem] font-normal tracking-tight text-[#F1F5F9] leading-[0.95] mb-7">
              {HERO_CONTENT.name}
            </h1>

            <div className="max-w-xl space-y-4 mb-9">
              <p className="text-lg sm:text-xl text-[#F1F5F9]/95 leading-relaxed font-normal">
                {HERO_CONTENT.lead}
              </p>
              <p className="text-sm sm:text-base text-[#A8B6C9] leading-relaxed">
                {HERO_CONTENT.sublead}
              </p>
            </div>

            {/* Specialisations ribbon */}
            <div className="flex flex-wrap gap-2 mb-10">
              {SITE_IDENTITY.specialisations.map((spec) => (
                <span
                  key={spec}
                  className="border border-[#26364D] bg-[#14233B]/75 px-3 py-1.5 font-mono text-[11px] tracking-[0.08em] text-[#A8B6C9]"
                >
                  {spec}
                </span>
              ))}
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 bg-[#3478F6] px-6 py-3.5 text-sm font-medium tracking-wide text-[#F1F5F9] shadow-lg shadow-[#3478F6]/15 transition-all duration-200 hover:bg-[#2563EB]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight
                  className="w-4 h-4 text-[#F1F5F9] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={SITE_IDENTITY.cvPath}
                download={SITE_IDENTITY.cvFileName}
                className="inline-flex items-center gap-2.5 border border-[#26364D] bg-[#14233B]/80 px-6 py-3.5 text-sm font-medium tracking-wide text-[#F1F5F9] transition-all duration-200 hover:border-[#3478F6] hover:bg-[#14233B]"
              >
                <Download className="w-4 h-4 text-[#48C6E5]" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Secondary social links */}
            <div className="pt-7 border-t border-[#26364D] flex flex-wrap items-center gap-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A8B6C9]">
                Profiles
              </span>
              <div className="flex flex-wrap items-center gap-5">
                {heroSocials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-sm text-[#A8B6C9] transition-colors hover:text-[#F1F5F9]"
                  >
                    <SocialIcon
                      name={social.name}
                      className="w-4 h-4 text-[#48C6E5] transition-transform duration-200 group-hover:-translate-y-0.5"
                    />
                    <span>{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Editorial Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Subtle blue ambient lighting behind photograph */}
              <div
                className="pointer-events-none absolute -inset-6 bg-[radial-gradient(circle_at_center,rgba(52,120,246,0.20),rgba(72,198,229,0.08)_48%,transparent_72%)] blur-xl"
                aria-hidden="true"
              />
              {/* Architectural offset frame */}
              <div
                className="hidden sm:block absolute -top-3 -right-3 w-full h-full border border-[#3478F6]/30 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative border border-[#26364D] bg-[#14233B] p-2.5 sm:p-3 shadow-2xl shadow-black/40">
                <div className="relative aspect-square w-full overflow-hidden bg-[#0B1220]">
                  <Image
                    src={SITE_IDENTITY.aboutPortraitPath}
                    alt="Portrait of Alan Jose, Software Developer"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 480px"
                    className="object-cover object-[55%_22%]"
                  />
                </div>

                <div className="pt-3.5 pb-1 px-1 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-serif text-sm text-[#F1F5F9]">
                      Alan Jose
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A8B6C9]">
                      Malappuram, Kerala
                    </p>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#48C6E5]">
                    BCA · AI &amp; Web
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
