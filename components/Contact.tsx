"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  AlertCircle,
  Mail,
  MapPin,
  Phone,
  Send,
  ExternalLink,
} from "lucide-react";
import { SITE_IDENTITY, SOCIAL_LINKS } from "@/lib/portfolio-data";
import { Reveal, SectionHeading } from "./EditorialMotion";
import { SocialIcon } from "./SocialIcons";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const validateEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedSubject = form.subject.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setFeedback({
        type: "error",
        text: "Please complete all fields before sending your message.",
      });
      return;
    }

    if (!validateEmail(trimmedEmail)) {
      setFeedback({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    setSubmitting(true);

    const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            subject: trimmedSubject,
            message: trimmedMessage,
          }),
        });

        if (!res.ok) {
          throw new Error("Failed to send message");
        }

        setForm(INITIAL_FORM);
        setFeedback({
          type: "success",
          text: "Your message has been delivered. Thank you for reaching out.",
        });
      } catch {
        setFeedback({
          type: "error",
          text: `Could not reach the configured form service. Please email directly at ${SITE_IDENTITY.email}.`,
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const mailtoSubject = encodeURIComponent(trimmedSubject);
    const mailtoBody = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    window.location.href = `mailto:${SITE_IDENTITY.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

    setSubmitting(false);
    setFeedback({
      type: "success",
      text: `Your default email application has been opened to send this message to ${SITE_IDENTITY.email}. (Direct server-side delivery activates automatically once NEXT_PUBLIC_CONTACT_ENDPOINT is configured.)`,
    });
  };

  return (
    <section id="contact" className="bg-[#101A2B]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20 sm:py-24 lg:py-28">
        <Reveal>
          <SectionHeading
            index="08"
            eyebrow="Get in Touch"
            title="Let's Connect."
            description="I am open to connecting with professionals, exploring opportunities, collaborating on interesting projects and learning from new experiences. Feel free to reach out."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Direct Contact & Social Channels */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="border border-[#26364D] bg-[#14233B]/75 p-6 sm:p-7 space-y-5">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#48C6E5]">
                Direct Details
              </h3>

              <div className="space-y-4 text-sm">
                <a
                  href={`mailto:${SITE_IDENTITY.email}`}
                  className="group flex items-start gap-3.5 p-3 border border-[#26364D] bg-[#0B1220] transition-colors hover:border-[#3478F6]"
                >
                  <Mail
                    className="w-4 h-4 text-[#48C6E5] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#A8B6C9]">
                      Email
                    </p>
                    <p className="text-[#F1F5F9] break-all group-hover:text-[#48C6E5] transition-colors">
                      {SITE_IDENTITY.email}
                    </p>
                  </div>
                </a>

                <a
                  href={SITE_IDENTITY.phoneHref}
                  className="group flex items-start gap-3.5 p-3 border border-[#26364D] bg-[#0B1220] transition-colors hover:border-[#3478F6]"
                >
                  <Phone
                    className="w-4 h-4 text-[#48C6E5] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#A8B6C9]">
                      Phone
                    </p>
                    <p className="text-[#F1F5F9] group-hover:text-[#48C6E5] transition-colors">
                      {SITE_IDENTITY.phone}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 p-3 border border-[#26364D] bg-[#0B1220]">
                  <MapPin
                    className="w-4 h-4 text-[#48C6E5] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#A8B6C9]">
                      Location
                    </p>
                    <p className="text-[#F1F5F9]">{SITE_IDENTITY.location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Profiles Grid */}
            <div className="border border-[#26364D] bg-[#14233B]/75 p-6 sm:p-7">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#48C6E5] mb-4">
                Social &amp; Developer Profiles
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 border border-[#26364D] bg-[#0B1220] px-4 py-3 transition-colors hover:border-[#3478F6]"
                  >
                    <div className="flex items-center gap-3">
                      <SocialIcon
                        name={link.name}
                        className="w-4 h-4 text-[#48C6E5]"
                      />
                      <div>
                        <p className="text-sm text-[#F1F5F9] group-hover:text-[#48C6E5] transition-colors">
                          {link.name}
                        </p>
                        <p className="font-mono text-[10px] text-[#A8B6C9]">
                          {link.handle}
                        </p>
                      </div>
                    </div>
                    <ExternalLink
                      className="w-3.5 h-3.5 text-[#A8B6C9] group-hover:text-[#3478F6]"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#26364D] bg-[#14233B]/70 p-6 sm:p-8 space-y-5 shadow-lg shadow-black/20"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#26364D]">
                <h3 className="font-serif text-2xl text-[#F1F5F9]">
                  Send a Message
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A8B6C9]">
                  Mailto Fallback Active
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.15em] text-[#A8B6C9] mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Your full name"
                    className="w-full border border-[#26364D] bg-[#0B1220] px-4 py-3 text-sm text-[#F1F5F9] placeholder:text-[#A8B6C9]/45 transition-colors focus:border-[#3478F6] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.15em] text-[#A8B6C9] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="you@example.com"
                    className="w-full border border-[#26364D] bg-[#0B1220] px-4 py-3 text-sm text-[#F1F5F9] placeholder:text-[#A8B6C9]/45 transition-colors focus:border-[#3478F6] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] uppercase tracking-[0.15em] text-[#A8B6C9] mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  placeholder="Opportunity, collaboration, or inquiry"
                  className="w-full border border-[#26364D] bg-[#0B1220] px-4 py-3 text-sm text-[#F1F5F9] placeholder:text-[#A8B6C9]/45 transition-colors focus:border-[#3478F6] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-[0.15em] text-[#A8B6C9] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Write your message here..."
                  className="w-full border border-[#26364D] bg-[#0B1220] px-4 py-3 text-sm text-[#F1F5F9] placeholder:text-[#A8B6C9]/45 transition-colors focus:border-[#3478F6] focus:outline-none resize-y"
                />
              </div>

              {feedback ? (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 border p-3.5 text-xs sm:text-sm leading-relaxed ${
                    feedback.type === "success"
                      ? "border-[#48C6E5]/55 bg-[#0B1220] text-[#F1F5F9]"
                      : "border-rose-400/45 bg-[#0B1220] text-rose-200"
                  }`}
                >
                  {feedback.type === "success" ? (
                    <CheckCircle2
                      className="w-4 h-4 text-[#48C6E5] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertCircle
                      className="w-4 h-4 text-rose-300 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <span>{feedback.text}</span>
                </div>
              ) : null}

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2.5 bg-[#3478F6] px-6 py-3.5 text-sm font-medium tracking-wide text-[#F1F5F9] whitespace-nowrap shrink-0 transition-colors hover:bg-[#2563EB] disabled:opacity-60 cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
                </button>

                <p className="font-mono text-[11px] text-[#A8B6C9]">
                  No backend configured — submits via email client or{" "}
                  <code className="text-[#48C6E5]">NEXT_PUBLIC_CONTACT_ENDPOINT</code>.
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
