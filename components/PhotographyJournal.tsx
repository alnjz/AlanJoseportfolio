"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { Reveal, SectionHeading } from "./EditorialMotion";

type GalleryCategory =
  | "All"
  | "Travel & Exploration"
  | "Motorcycle Journeys"
  | "Landscapes"
  | "Personal Moments"
  | "Lifestyle";

interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  categories: Exclude<GalleryCategory, "All">[];
}

const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Travel & Exploration",
  "Motorcycle Journeys",
  "Landscapes",
  "Personal Moments",
  "Lifestyle",
];

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "travel-tea-mountains",
    src: "/images/alan-travel.jpg",
    alt: "Two glasses of tea on a motorcycle seat overlooking misty green mountains",
    width: 768,
    height: 1024,
    categories: ["Travel & Exploration", "Motorcycle Journeys", "Landscapes"],
  },
  {
    id: "motorcycle-hunter",
    src: "/images/alan-gallery-motorcycle.jpg",
    alt: "Alan Jose seated on a Royal Enfield Hunter 350 motorcycle",
    width: 624,
    height: 1024,
    categories: ["Motorcycle Journeys", "Lifestyle"],
  },
  {
    id: "mountain-summit",
    src: "/images/alan-gallery-summit.jpg",
    alt: "Alan Jose standing on a mountain cliff overlooking green hills and valleys at dusk",
    width: 768,
    height: 1024,
    categories: ["Travel & Exploration", "Landscapes"],
  },
  {
    id: "harbour-sunset",
    src: "/images/alan-gallery-harbour.jpg",
    alt: "Alan Jose seated along a waterfront stone wall beside boats at sunset",
    width: 768,
    height: 1024,
    categories: ["Travel & Exploration", "Landscapes", "Lifestyle"],
  },
  {
    id: "camera-mirror",
    src: "/images/alan-gallery-camera.jpg",
    alt: "Alan Jose and a friend capturing a mirror portrait with a DSLR camera",
    width: 723,
    height: 1024,
    categories: ["Personal Moments", "Lifestyle"],
  },
  {
    id: "friends-ride",
    src: "/images/alan-gallery-friends.jpg",
    alt: "Alan Jose with a group of friends gathered around motorcycles on a roadside",
    width: 815,
    height: 1024,
    categories: ["Motorcycle Journeys", "Personal Moments"],
  },
  {
    id: "parrot-moment",
    src: "/images/alan-gallery-parrot.jpg",
    alt: "Alan Jose smiling in a mirror selfie with a pet parrot perched on his arm",
    width: 768,
    height: 1024,
    categories: ["Lifestyle", "Personal Moments"],
  },
  {
    id: "family-outdoors",
    src: "/images/alan-gallery-family.jpg",
    alt: "Alan Jose holding a young child outdoors beneath green trees",
    width: 768,
    height: 1024,
    categories: ["Personal Moments"],
  },
];

export function PhotographyJournal() {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos =
    selectedCategory === "All"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) =>
          photo.categories.includes(selectedCategory)
        );

  const activePhoto =
    lightboxIndex !== null && visiblePhotos[lightboxIndex]
      ? visiblePhotos[lightboxIndex]
      : null;

  const showPrevious = () => {
    setLightboxIndex((prev) => {
      if (prev === null || visiblePhotos.length === 0) return null;
      return (prev - 1 + visiblePhotos.length) % visiblePhotos.length;
    });
  };

  const showNext = () => {
    setLightboxIndex((prev) => {
      if (prev === null || visiblePhotos.length === 0) return null;
      return (prev + 1) % visiblePhotos.length;
    });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => {
          if (prev === null || visiblePhotos.length === 0) return null;
          return (prev - 1 + visiblePhotos.length) % visiblePhotos.length;
        });
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => {
          if (prev === null || visiblePhotos.length === 0) return null;
          return (prev + 1) % visiblePhotos.length;
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  useEffect(() => {
    document.body.style.overflow = activePhoto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activePhoto]);

  return (
    <section
      id="beyond-the-frame"
      className="border-b border-[#26364D] bg-[#0B1220]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20 sm:py-24 lg:py-28">
        <Reveal>
          <SectionHeading
            index="GALLERY"
            eyebrow="Personal Photography Journal"
            title="Beyond the Frame"
            description="A collection of journeys, moments and experiences beyond technology."
          />
        </Reveal>

        {/* Subtle Category Filter Bar */}
        <Reveal className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter gallery photographs by category"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#3478F6] text-[#F1F5F9]"
                      : "border border-[#26364D] bg-[#14233B]/75 text-[#A8B6C9] hover:border-[#3478F6]/60 hover:text-[#F1F5F9]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[11px] text-[#A8B6C9]">
            {String(visiblePhotos.length).padStart(2, "0")}{" "}
            {visiblePhotos.length === 1 ? "photograph" : "photographs"}
          </span>
        </Reveal>

        {/* Edge-to-Edge Masonry Photography Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
          {visiblePhotos.map((photo, idx) => (
            <div key={photo.id} className="mb-5 break-inside-avoid">
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative block w-full overflow-hidden border border-[#26364D] bg-[#080E1A] transition-colors duration-300 hover:border-[#3478F6]/80 focus-visible:outline-none cursor-pointer"
                aria-label={`View full size photograph: ${photo.alt}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="block w-full h-auto transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <span
                  className="pointer-events-none absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center border border-[#26364D] bg-[#0B1220]/85 text-[#F1F5F9] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                  aria-hidden="true"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#48C6E5]" />
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#060A14]/94 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.alt}
            onClick={() => setLightboxIndex(null)}
          >
            {/* Top Bar */}
            <div
              className="flex items-center justify-between gap-4 px-5 sm:px-8 py-4 border-b border-[#26364D] bg-[#0B1220]/90"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 font-mono text-xs text-[#A8B6C9] min-w-0">
                <span className="text-[#48C6E5] shrink-0 whitespace-nowrap">
                  {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                  {String(visiblePhotos.length).padStart(2, "0")}
                </span>
                <span className="text-[#26364D] shrink-0">|</span>
                <span className="uppercase tracking-[0.14em] truncate">
                  {activePhoto.categories.join(" · ")}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#26364D] bg-[#14233B] text-[#F1F5F9] transition-colors hover:border-[#3478F6] cursor-pointer"
                aria-label="Close photograph lightbox"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Center Viewport with Previous / Next Controls */}
            <div className="relative flex-1 flex items-center justify-center p-4 sm:p-10">
              {visiblePhotos.length > 1 ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showPrevious();
                  }}
                  className="absolute left-3 sm:left-6 z-10 inline-flex h-10 w-10 items-center justify-center border border-[#26364D] bg-[#101A2B]/90 text-[#F1F5F9] transition-colors hover:border-[#3478F6] hover:text-[#48C6E5] cursor-pointer"
                  aria-label="Previous photograph"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
              ) : null}

              <motion.div
                key={activePhoto.id}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-5xl max-h-[82vh] w-full h-full flex items-center justify-center"
              >
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  width={activePhoto.width}
                  height={activePhoto.height}
                  sizes="95vw"
                  className="max-h-[82vh] w-auto h-auto max-w-full object-contain border border-[#26364D] bg-[#080E1A]"
                />
              </motion.div>

              {visiblePhotos.length > 1 ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showNext();
                  }}
                  className="absolute right-3 sm:right-6 z-10 inline-flex h-10 w-10 items-center justify-center border border-[#26364D] bg-[#101A2B]/90 text-[#F1F5F9] transition-colors hover:border-[#3478F6] hover:text-[#48C6E5] cursor-pointer"
                  aria-label="Next photograph"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
