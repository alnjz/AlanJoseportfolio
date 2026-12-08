"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { NAV_ITEMS, SITE_IDENTITY, SOCIAL_LINKS } from "@/lib/portfolio-data";
import { SocialIcon } from "./SocialIcons";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#26364D] bg-[#080E1A] text-[#F1F5F9]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#26364D]">
          {/* Identity */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3 group"
              aria-label="Alan Jose home"
            >
              <span className="font-serif text-2xl font-semibold tracking-tight text-[#F1F5F9]">
                AJ<span className="text-[#48C6E5]">.</span>
              </span>
              <span className="text-[#26364D]">—</span>
              <span className="font-serif text-xl text-[#F1F5F9] group-hover:text-[#48C6E5] transition-colors">
                {SITE_IDENTITY.name}.
              </span>
            </Link>

            <p className="text-sm text-[#A8B6C9]">
              {SITE_IDENTITY.title} | {SITE_IDENTITY.subtitle}
            </p>

            <a
              href={`mailto:${SITE_IDENTITY.email}`}
              className="inline-flex items-center gap-2 font-mono text-xs text-[#48C6E5] hover:text-[#3478F6] hover:underline break-all transition-colors"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{SITE_IDENTITY.email}</span>
            </a>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A8B6C9] mb-4">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-[#A8B6C9] transition-colors hover:text-[#F1F5F9]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links & Back to Top */}
          <div className="md:col-span-3 flex flex-col justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A8B6C9] mb-4">
                Connect
              </p>
              <div className="flex flex-wrap gap-2.5">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${link.name} profile`}
                    className="inline-flex h-9 w-9 items-center justify-center border border-[#26364D] bg-[#14233B] text-[#A8B6C9] transition-colors hover:border-[#3478F6] hover:text-[#48C6E5]"
                  >
                    <SocialIcon name={link.name} className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 border border-[#26364D] bg-[#14233B] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F1F5F9] whitespace-nowrap transition-colors hover:border-[#3478F6] hover:text-[#48C6E5] cursor-pointer"
              >
                <span>Back to Top</span>
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] text-[#A8B6C9]">
          <p>
            &copy; {currentYear} {SITE_IDENTITY.name}. All rights reserved.
          </p>
          <p>{SITE_IDENTITY.location}</p>
        </div>
      </div>
    </footer>
  );
}
