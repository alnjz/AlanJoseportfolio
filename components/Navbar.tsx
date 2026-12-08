"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_IDENTITY, SOCIAL_LINKS } from "@/lib/portfolio-data";
import { SocialIcon } from "./SocialIcons";

export function Navbar() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isHomePage) {
      if (pathname.startsWith("/projects")) {
        setActiveSection("projects");
      } else {
        setActiveSection("");
      }
      return;
    }

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-28% 0px -58% 0px",
        threshold: [0.05, 0.15, 0.35],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHomePage, pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const headerEl = document.querySelector("header");
    const navHeight = headerEl ? headerEl.getBoundingClientRect().height : 72;
    const targetTop =
      target.getBoundingClientRect().top + window.scrollY - navHeight - 4;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    const wasMobileOpen = mobileOpen;
    document.body.style.overflow = "";
    setMobileOpen(false);
    if (isHomePage) {
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        setActiveSection(id);
        if (window.location.hash !== `#${id}`) {
          window.history.replaceState(null, "", `#${id}`);
        }
        if (wasMobileOpen) {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              scrollToSection(id);
            });
          });
        } else {
          scrollToSection(id);
        }
      }
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-[#0B1220]/90 backdrop-blur-md border-b border-[#26364D]"
          : "bg-[#0B1220]/75 backdrop-blur-sm border-b border-[#26364D]/50"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 h-18 flex items-center justify-between gap-4"
      >
        <Link
          href="/"
          onClick={(e) => handleNavClick(e, "home")}
          className="group inline-flex items-center gap-2.5 focus-visible:outline-none"
          aria-label="Alan Jose — Return to homepage"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center border border-[#3478F6]/50 bg-[#14233B] font-serif text-base font-semibold tracking-tight text-[#F1F5F9] transition-colors duration-200 group-hover:border-[#48C6E5] group-hover:text-[#48C6E5]">
            AJ<span className="text-[#48C6E5]">.</span>
          </span>
          <span className="hidden xl:inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-[#A8B6C9] transition-colors group-hover:text-[#F1F5F9]">
            Alan Jose
          </span>
        </Link>

        <div className="hidden min-[1200px]:flex items-center gap-3 2xl:gap-5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative py-2 text-[12px] 2xl:text-[13px] tracking-wide transition-colors duration-200 whitespace-nowrap ${
                  isActive
                    ? "text-[#F1F5F9]"
                    : "text-[#A8B6C9] hover:text-[#F1F5F9]"
                }`}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#3478F6]"
                  />
                ) : null}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={SITE_IDENTITY.cvPath}
            download={SITE_IDENTITY.cvFileName}
            className="group inline-flex items-center gap-2 border border-[#3478F6]/55 bg-[#14233B] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F1F5F9] transition-all duration-200 hover:border-[#3478F6] hover:bg-[#3478F6] hover:text-[#F1F5F9]"
          >
            <Download className="w-3.5 h-3.5 text-[#48C6E5] group-hover:text-[#F1F5F9]" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="min-[1200px]:hidden inline-flex h-9 w-9 items-center justify-center border border-[#26364D] bg-[#14233B] text-[#F1F5F9] transition-colors hover:border-[#3478F6]"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="min-[1200px]:hidden absolute left-0 right-0 top-full z-50 overflow-hidden border-t border-b border-[#26364D] bg-[#0B1220]/98 backdrop-blur-lg shadow-2xl shadow-black/50"
          >
            <div className="mx-auto max-w-7xl px-5 sm:px-8 py-6 flex flex-col gap-5 max-h-[calc(100vh-4.5rem)] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`flex items-center justify-between px-3 py-3 border-b border-[#26364D]/70 transition-colors ${
                        isActive
                          ? "text-[#48C6E5]"
                          : "text-[#F1F5F9] hover:text-[#48C6E5]"
                      }`}
                    >
                      <span className="text-base">{item.label}</span>
                      <span className="font-mono text-[11px] text-[#A8B6C9]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  );
                })}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={SITE_IDENTITY.cvPath}
                  download={SITE_IDENTITY.cvFileName}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-2 border border-[#3478F6] bg-[#3478F6] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F1F5F9] transition-colors hover:bg-[#2563EB]"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </a>

                <div className="flex items-center gap-3">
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
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
