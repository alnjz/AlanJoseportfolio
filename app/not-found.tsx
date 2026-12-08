import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B1220] text-[#F1F5F9]">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-5 sm:px-8 py-24">
        <div className="max-w-xl w-full border border-[#26364D] bg-[#14233B]/75 p-8 sm:p-12 text-center space-y-6 shadow-xl shadow-black/25">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#48C6E5]">
            Error 404
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#F1F5F9]">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-[#A8B6C9] leading-relaxed">
            The page you are looking for does not exist or may have been moved.
            Return to the portfolio homepage to explore Alan Jose&apos;s work and
            background.
          </p>
          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-[#3478F6] px-6 py-3 text-xs font-mono uppercase tracking-[0.16em] text-[#F1F5F9] transition-colors hover:bg-[#2563EB]"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Return to Homepage</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
