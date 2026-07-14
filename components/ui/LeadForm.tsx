"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import { whatsappHref } from "@/lib/contact";

interface FormState {
  name: string;
  phone: string;
  businessType: string;
  budget: string;
}

interface FieldError {
  name?: string;
  phone?: string;
  businessType?: string;
  budget?: string;
}

const BUDGET_OPTIONS = [
  "Under ₹25,000",
  "₹25,000 – ₹60,000",
  "₹60,000 – ₹1,50,000",
  "₹1,50,000+",
];

const BUSINESS_TYPES = [
  "Restaurant / Café",
  "Retail / E-commerce",
  "Healthcare / Clinic",
  "Real Estate",
  "Education / Coaching",
  "Professional Services",
  "Manufacturing",
  "Other",
];

const PHONE_REGEX = /^(\+91)?[6-9]\d{9}$/;

export function LeadForm({ compact = false }: { compact?: boolean }) {
  const [form, setForm] = useState<FormState>({ name: "", phone: "", businessType: "", budget: "" });
  const [errors, setErrors] = useState<FieldError>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");

  function validate(): boolean {
    const e: FieldError = {};
    if (form.name.trim().length < 2) e.name = "Enter your full name.";
    if (!PHONE_REGEX.test(form.phone.replace(/\s/g, ""))) e.phone = "Enter a valid 10-digit mobile number.";
    if (!form.businessType) e.businessType = "Select your business type.";
    if (!form.budget) e.budget = "Select your budget range.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    setServerError("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
      } else {
        setServerError(data.message ?? "Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setServerError("Network error. Please check your connection.");
      setStatus("error");
    }
  }

  function handleChange(field: keyof FormState, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  if (status === "success") {
    return (
      <motion.div
        className="flex flex-col items-center gap-5 py-10 text-center md:gap-6 md:py-12"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-volt text-2xl md:h-16 md:w-16 md:text-3xl">✓</div>
        <div>
          <h3 className="font-display text-display-md text-ink">We&apos;ll be in touch!</h3>
          <p className="mt-2 text-body-sm text-ink-muted md:text-body-md">
            Our team will call you within 24 hours. Or reach us instantly on WhatsApp.
          </p>
        </div>
        <a
          href={whatsappHref(`Hi, I just filled the contact form. My name is ${form.name}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full border border-ink/10 bg-ink/5 px-5 py-3 font-sans text-[0.85rem] font-semibold text-ink transition-colors hover:border-volt/50 hover:text-volt md:px-6"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
          Continue on WhatsApp
        </a>
      </motion.div>
    );
  }

  const inputClass = (field: keyof FieldError) =>
    `w-full rounded-xl border bg-surface-2 px-4 py-3 font-sans text-[0.9rem] text-ink placeholder:text-ink-muted/50 outline-none transition-all duration-200 focus:border-volt focus:ring-1 focus:ring-volt ${
      errors[field] ? "border-red-500" : "border-ink/10"
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? "space-y-4" : "space-y-4 md:space-y-5"}>
      {/* Name */}
      <div>
        <label htmlFor="lead-name" className="mb-1.5 block text-label text-ink-muted">Your Name *</label>
        <input
          id="lead-name"
          type="text"
          placeholder="Rajesh Kumar"
          value={form.name}
          onChange={(e) => handleChange("name", e.target.value)}
          className={inputClass("name")}
          autoComplete="name"
        />
        <FieldErrorMsg msg={errors.name} />
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="lead-phone" className="mb-1.5 block text-label text-ink-muted">Mobile Number *</label>
        <input
          id="lead-phone"
          type="tel"
          placeholder="98765 43210"
          value={form.phone}
          onChange={(e) => handleChange("phone", e.target.value)}
          className={inputClass("phone")}
          autoComplete="tel"
          inputMode="numeric"
        />
        <FieldErrorMsg msg={errors.phone} />
      </div>

      {/* Business type */}
      <div>
        <label htmlFor="lead-business" className="mb-1.5 block text-label text-ink-muted">Business Type *</label>
        <select
          id="lead-business"
          value={form.businessType}
          onChange={(e) => handleChange("businessType", e.target.value)}
          className={inputClass("businessType")}
        >
          <option value="">Select your business</option>
          {BUSINESS_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        <FieldErrorMsg msg={errors.businessType} />
      </div>

      {/* Budget — 1-col on xs, 2-col on sm+ */}
      <div>
        <label className="mb-1.5 block text-label text-ink-muted">Budget Range *</label>
        <div className="grid grid-cols-1 gap-2 xs:grid-cols-2 sm:grid-cols-2">
          {BUDGET_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => handleChange("budget", opt)}
              className={`rounded-xl border px-3 py-2.5 text-left font-sans text-[0.78rem] font-medium transition-all duration-200 ${
                form.budget === opt
                  ? "border-volt bg-volt/10 text-volt"
                  : "border-ink/10 bg-surface-2 text-ink-muted hover:border-ink/30"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        <FieldErrorMsg msg={errors.budget} />
      </div>

      {/* Server error */}
      <AnimatePresence>
        {status === "error" && serverError && (
          <motion.p
            className="text-[0.78rem] text-red-400"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {serverError}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-xl bg-volt py-3.5 font-sans text-[0.9rem] font-bold text-canvas transition-all hover:bg-volt-dim disabled:cursor-not-allowed disabled:opacity-60 md:py-4 md:text-[0.95rem]"
      >
        {status === "loading" ? "Sending..." : "Get My Free Consultation →"}
      </button>

      <p className="text-center text-[0.7rem] text-ink-muted">No spam. We&apos;ll call within 24 hours.</p>
    </form>
  );
}

function FieldErrorMsg({ msg }: { msg?: string }) {
  return (
    <AnimatePresence>
      {msg && (
        <motion.p
          className="mt-1 text-[0.72rem] text-red-400"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
        >
          {msg}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
