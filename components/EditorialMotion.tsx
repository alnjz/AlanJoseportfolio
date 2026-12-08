"use client";

import React from "react";
import { motion, MotionConfig } from "framer-motion";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-12 md:mb-16">
      <div className="flex items-center gap-3 mb-4">
        <span className="font-mono text-xs tracking-[0.2em] text-[#48C6E5]">
          {index}
        </span>
        <span className="h-px w-8 bg-[#3478F6]/70" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#A8B6C9]">
          {eyebrow}
        </span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <h2 className="lg:col-span-7 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal tracking-tight text-[#F1F5F9] leading-[1.12]">
          {title}
        </h2>
        {description ? (
          <p className="lg:col-span-5 text-sm sm:text-base text-[#A8B6C9] leading-relaxed">
            {description}
          </p>
        ) : null}
      </div>
      <div className="mt-8 h-px w-full bg-[#26364D]" aria-hidden="true" />
    </div>
  );
}
