"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { SERVICE_DROPDOWN_OPTIONS } from "@/data/agency";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface ContactSectionProps {
  preselectedService?: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  businessName: string;
  serviceType: string;
  description: string;
}

interface SubmitSuccess {
  referenceId: string;
  whatsappUrl: string;
}

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    phone: "",
    businessName: "",
    serviceType: SERVICE_DROPDOWN_OPTIONS[0],
    description: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmitSuccess | null>(null);

  useEffect(() => {
    if (
      preselectedService &&
      SERVICE_DROPDOWN_OPTIONS.includes(
        preselectedService as (typeof SERVICE_DROPDOWN_OPTIONS)[number]
      )
    ) {
      setForm((prev) => ({ ...prev, serviceType: preselectedService }));
    }
  }, [preselectedService]);

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (!/^[+\d][\d\s()-]{6,20}$/.test(form.phone.trim())) {
      errors.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (form.description.trim().length < 10) {
      errors.description =
        "Please describe your project idea (at least 10 characters).";
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setSubmitted(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as {
        ok: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
        referenceId?: string;
        whatsappUrl?: string;
      };

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setServerError(
          payload.error ||
            "Unable to submit inquiry. Please verify your inputs or contact us directly."
        );
        return;
      }

      setSubmitted({
        referenceId: payload.referenceId || "RECORDED",
        whatsappUrl: payload.whatsappUrl || buildWhatsAppUrl(),
      });
      setForm({
        fullName: "",
        email: "",
        phone: "",
        businessName: "",
        serviceType: SERVICE_DROPDOWN_OPTIONS[0],
        description: "",
      });
    } catch {
      setServerError(
        "Network error while sending your inquiry. Please retry or message us on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const updateField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const inputBase =
    "w-full rounded-xl border border-[#D4AF37]/25 bg-[#050505]/90 px-4 py-3 text-base text-white placeholder-[#A1A1A1]/50 outline-none transition-colors focus:border-[#F5D76E]";

  return (
    <section
      id="contact"
      className="relative border-t border-[#D4AF37]/15 bg-[#0A0A0A]/70 py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Info & Direct Contact */}
          <div className="gsap-reveal lg:col-span-5">
            <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
              Let&apos;s Build Something
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              YOUR NEXT BIG IDEA{" "}
              <span className="text-gold-gradient">STARTS HERE.</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A1A1A1] sm:text-lg">
              Tell us what you have in mind. Let&apos;s turn your vision into
              something extraordinary.
            </p>

            {/* Direct Action Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              {SITE_CONFIG.contacts.map((person, index) => (
                <MagneticButton
                  key={person.phoneHref}
                  href={buildWhatsAppUrl(
                    undefined,
                    person.whatsappNumber,
                    person.name
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant={index === 0 ? "gold" : "glass"}
                >
                  <MessageCircle
                    className={`h-4 w-4 ${index === 0 ? "" : "text-[#F5D76E]"}`}
                  />
                  WhatsApp ({person.name})
                </MagneticButton>
              ))}

              <MagneticButton href={SITE_CONFIG.emailHref} variant="glass">
                <Mail className="h-4 w-4 text-[#F5D76E]" />
                Email Us
              </MagneticButton>
            </div>

            {/* Contact Details Card */}
            <div className="glass-gold-card mt-10 rounded-2xl p-6 sm:p-7">
              <div className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#D4AF37]">
                Direct Agency Desk
              </div>
              <div className="mt-4 space-y-3.5 text-sm">
                {SITE_CONFIG.contacts.map((person) => (
                  <a
                    key={person.phoneHref}
                    href={person.phoneHref}
                    className="flex items-center gap-3 text-white transition-colors hover:text-[#F5D76E]"
                  >
                    <Phone className="h-4 w-4 text-[#D4AF37]" />
                    <span>
                      {person.name}: <strong>{person.phoneDisplay}</strong>
                    </span>
                  </a>
                ))}
                <a
                  href={SITE_CONFIG.emailHref}
                  className="flex items-center gap-3 text-[#A1A1A1] transition-colors hover:text-[#F5D76E]"
                >
                  <Mail className="h-4 w-4 text-[#D4AF37]" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-[#D4AF37]/15 pt-5 text-xs font-medium uppercase tracking-wider text-[#A1A1A1]">
                <a
                  href={SITE_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-[#D4AF37]/25 px-3 py-1.5 transition-colors hover:border-[#F5D76E] hover:text-[#F5D76E]"
                >
                  Instagram
                </a>
                <a
                  href={SITE_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-[#D4AF37]/25 px-3 py-1.5 transition-colors hover:border-[#F5D76E] hover:text-[#F5D76E]"
                >
                  LinkedIn
                </a>
                <a
                  href={SITE_CONFIG.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-[#D4AF37]/25 px-3 py-1.5 transition-colors hover:border-[#F5D76E] hover:text-[#F5D76E]"
                >
                  Facebook
                </a>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="gsap-reveal lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-gold-card rounded-2xl p-6 sm:p-10"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#F5D76E]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => updateField("fullName", e.target.value)}
                    placeholder="Enter your full name"
                    className={inputBase}
                  />
                  {fieldErrors.fullName && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#F5D76E]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="you@company.com"
                    className={inputBase}
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#F5D76E]"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className={inputBase}
                  />
                  {fieldErrors.phone && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {fieldErrors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="businessName"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#A1A1A1]"
                  >
                    Business Name (Optional)
                  </label>
                  <input
                    id="businessName"
                    name="businessName"
                    type="text"
                    value={form.businessName}
                    onChange={(e) => updateField("businessName", e.target.value)}
                    placeholder="Your cafe, gym, clinic, or brand"
                    className={inputBase}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="serviceType"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#F5D76E]"
                >
                  Type of Service *
                </label>
                <select
                  id="serviceType"
                  name="serviceType"
                  value={form.serviceType}
                  onChange={(e) => updateField("serviceType", e.target.value)}
                  className={inputBase}
                >
                  {SERVICE_DROPDOWN_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#0A0A0A] text-white">
                      {opt}
                    </option>
                  ))}
                </select>
                {fieldErrors.serviceType && (
                  <p className="mt-1.5 text-xs text-rose-400">
                    {fieldErrors.serviceType}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="description"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#F5D76E]"
                >
                  Project Description *
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  required
                  value={form.description}
                  onChange={(e) => updateField("description", e.target.value)}
                  placeholder="Share your goals, key features, or custom software idea..."
                  className={inputBase}
                />
                {fieldErrors.description && (
                  <p className="mt-1.5 text-xs text-rose-400">
                    {fieldErrors.description}
                  </p>
                )}
              </div>

              {serverError && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{serverError}</span>
                </div>
              )}

              {submitted && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-[#F5D76E]/50 bg-[#D4AF37]/10 p-4 text-sm text-[#F5D76E]"
                >
                  <div className="flex items-center gap-2 font-semibold">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>
                      Inquiry recorded! Reference ID:{" "}
                      <strong className="font-mono-label">
                        {submitted.referenceId}
                      </strong>
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#A1A1A1]">
                    Want an immediate conversation with {SITE_CONFIG.contactPerson}?{" "}
                    <a
                      href={submitted.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#F5D76E] underline"
                    >
                      Send your reference directly on WhatsApp →
                    </a>
                  </p>
                </div>
              )}

              <div className="mt-7">
                <MagneticButton
                  type="submit"
                  disabled={submitting}
                  variant="gold"
                  className="w-full sm:w-auto"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Submitting Inquiry...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Submit Inquiry
                    </>
                  )}
                </MagneticButton>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
