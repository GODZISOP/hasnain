"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Mail, MessageCircle, Send } from "lucide-react";

const WHATSAPP_NUMBER = "923188997033";
const DISPLAY_PHONE = "+923188997033";
const CONTACT_EMAIL = "sales25passionifyllc.com@gmail.com";

const SERVICE_OPTIONS = [
  "Amazon Brand Approval & Ungating",
  "Amazon Product Hunting & Research",
  "Amazon Wholesale FBA",
  "Amazon Account Management",
  "Amazon PPC Management",
  "Amazon Listing Optimization",
  "Brand & Supplier Relationship Management",
];

const BUSINESS_STAGES = [
  "New Amazon Seller",
  "Existing Wholesale Store",
  "Brand / Distributor",
  "Scaling FBA Account",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [replyTo, setReplyTo] = useState("");
  const [stage, setStage] = useState(BUSINESS_STAGES[1]);
  const [selectedServices, setSelectedServices] = useState<string[]>([
    SERVICE_OPTIONS[2],
    SERVICE_OPTIONS[0],
  ]);
  const [message, setMessage] = useState("");
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service],
    );
  };

  const buildBrief = () => {
    const servicesText =
      selectedServices.length > 0 ? selectedServices.join(", ") : "General Amazon Consultation";
    return [
      `Assalam o Alaikum / Hi Hasnain,`,
      ``,
      `Name: ${name.trim() || "Prospective Client"}`,
      `Contact: ${replyTo.trim() || "Provided via message"}`,
      `Business Stage: ${stage}`,
      `Interested Services: ${servicesText}`,
      ``,
      `Project Details:`,
      message.trim() || "Interested in scaling Amazon Wholesale FBA & brand approvals.",
    ].join("\n");
  };

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildBrief())}`;
  const emailHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Amazon Wholesale Inquiry — ${name.trim() || "Portfolio Visitor"}`,
  )}&body=${encodeURIComponent(buildBrief())}`;

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      /* clipboard may be blocked in non-HTTPS contexts */
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatusNote(
      "Your project brief is formatted below—click Send via WhatsApp or Send via Email to launch it immediately.",
    );
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Left column: Direct Channels (WhatsApp + Email + Socials) */}
      <div className="flex flex-col justify-between gap-6 lg:col-span-5">
        <div className="space-y-4">
          {/* Primary WhatsApp CTA Card */}
          <div className="rounded-3xl border border-[#facc15]/45 bg-[#121212] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#facc15] uppercase">
                <MessageCircle className="size-4" />
                WhatsApp · Direct Line
              </span>
              <button
                type="button"
                onClick={() => handleCopy(DISPLAY_PHONE, "phone")}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#1a1a1a] px-3 py-1 text-[11px] text-[#f5f5f0]/80 transition-colors hover:border-[#facc15] hover:text-[#facc15]"
              >
                {copiedField === "phone" ? (
                  <>
                    <Check className="size-3 text-[#facc15]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="size-3" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <p className="mt-3 text-xl font-semibold tracking-tight text-[#f5f5f0] sm:text-2xl">
              {DISPLAY_PHONE}
            </p>
            <p className="mt-1.5 text-sm text-[#a3a39a]">
              Fastest response for brand approvals, Seller Central audits, and wholesale sourcing.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#facc15] px-5 py-3.5 text-sm font-semibold text-[#070707] transition-all hover:-translate-y-0.5 hover:bg-[#fde047]"
            >
              <MessageCircle className="size-4" />
              Chat on WhatsApp Now
            </a>
          </div>

          {/* Primary Email CTA Card */}
          <div className="rounded-3xl border border-white/12 bg-[#121212] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#facc15] uppercase">
                <Mail className="size-4" />
                Business Email
              </span>
              <button
                type="button"
                onClick={() => handleCopy(CONTACT_EMAIL, "email")}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#1a1a1a] px-3 py-1 text-[11px] text-[#f5f5f0]/80 transition-colors hover:border-[#facc15] hover:text-[#facc15]"
              >
                {copiedField === "email" ? (
                  <>
                    <Check className="size-3 text-[#facc15]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="size-3" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <p className="mt-3 break-all text-base font-semibold tracking-tight text-[#f5f5f0] sm:text-lg">
              {CONTACT_EMAIL}
            </p>
            <p className="mt-1.5 text-sm text-[#a3a39a]">
              Send supplier catalogs, wholesale partnership proposals, or account details directly.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-5 inline-flex w-full items-center justify-center gap-2.5 rounded-2xl border border-[#facc15]/45 bg-[#181818] px-5 py-3.5 text-sm font-semibold text-[#facc15] transition-colors hover:bg-[#facc15]/10"
            >
              <Mail className="size-4" />
              Send Email
            </a>
          </div>
        </div>
      </div>

      {/* Right column: Interactive Consultation Brief Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-white/12 bg-[#121212] p-6 sm:p-8 lg:col-span-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-5">
          <div>
            <p className="font-mono text-[11px] tracking-[0.18em] text-[#facc15] uppercase">
              Project Inquiry
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-[-0.025em] text-[#f5f5f0]">
              Tell Me About Your Amazon Store
            </h2>
          </div>
          <span className="rounded-full border border-white/15 bg-[#181818] px-3 py-1 font-mono text-[11px] text-[#a3a39a]">
            Since 2015 · 50+ Stores
          </span>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <label className="block space-y-2">
            <span className="text-xs font-medium tracking-wide text-[#f5f5f0]/80 uppercase">
              Your Name
            </span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Ahmed Khan"
              className="w-full rounded-xl border border-white/15 bg-[#090909] px-4 py-3 text-sm text-[#f5f5f0] placeholder:text-[#73736b] focus:border-[#facc15] focus:outline-none"
            />
          </label>

          <label className="block space-y-2">
            <span className="text-xs font-medium tracking-wide text-[#f5f5f0]/80 uppercase">
              Email or WhatsApp Number
            </span>
            <input
              type="text"
              required
              value={replyTo}
              onChange={(e) => setReplyTo(e.target.value)}
              placeholder="e.g., +92 300 ... or you@company.com"
              className="w-full rounded-xl border border-white/15 bg-[#090909] px-4 py-3 text-sm text-[#f5f5f0] placeholder:text-[#73736b] focus:border-[#facc15] focus:outline-none"
            />
          </label>
        </div>

        {/* Business Stage */}
        <div className="mt-6 space-y-2.5">
          <span className="block text-xs font-medium tracking-wide text-[#f5f5f0]/80 uppercase">
            Current Stage
          </span>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {BUSINESS_STAGES.map((item) => {
              const active = stage === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setStage(item)}
                  className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                    active
                      ? "border-[#facc15] bg-[#facc15]/15 text-[#facc15]"
                      : "border-white/12 bg-[#0b0b0b] text-[#f5f5f0]/75 hover:border-white/30"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Services Multi-Select */}
        <div className="mt-6 space-y-2.5">
          <span className="block text-xs font-medium tracking-wide text-[#f5f5f0]/80 uppercase">
            Services Needed
          </span>
          <div className="flex flex-wrap gap-2">
            {SERVICE_OPTIONS.map((service) => {
              const active = selectedServices.includes(service);
              return (
                <button
                  key={service}
                  type="button"
                  onClick={() => toggleService(service)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-[#facc15] bg-[#facc15] text-[#070707]"
                      : "border-white/15 bg-[#0b0b0b] text-[#f5f5f0]/80 hover:border-[#facc15]/50"
                  }`}
                >
                  {service}
                </button>
              );
            })}
          </div>
        </div>

        {/* Message */}
        <label className="mt-6 block space-y-2">
          <span className="text-xs font-medium tracking-wide text-[#f5f5f0]/80 uppercase">
            Project Details / Goals
          </span>
          <textarea
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your marketplace (US, UK, CA, MX), target monthly sales, or brand approval requirements..."
            className="w-full resize-y rounded-xl border border-white/15 bg-[#090909] px-4 py-3 text-sm text-[#f5f5f0] placeholder:text-[#73736b] focus:border-[#facc15] focus:outline-none"
          />
        </label>

        {statusNote && (
          <p className="mt-4 rounded-xl border border-[#facc15]/35 bg-[#facc15]/10 px-4 py-3 text-xs leading-relaxed text-[#facc15]">
            {statusNote}
          </p>
        )}

        {/* Dual Action Buttons: Send via WhatsApp + Send via Email */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setStatusNote("Opening WhatsApp with your pre-filled inquiry...")}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#facc15] px-5 py-3.5 text-sm font-semibold text-[#070707] transition-all hover:-translate-y-0.5 hover:bg-[#fde047]"
          >
            <MessageCircle className="size-4" />
            Send via WhatsApp
          </a>

          <a
            href={emailHref}
            onClick={() => setStatusNote(`Opening email draft to ${CONTACT_EMAIL}...`)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-[#facc15]/45 bg-[#181818] px-5 py-3.5 text-sm font-semibold text-[#facc15] transition-colors hover:bg-[#facc15]/10"
          >
            <Send className="size-4" />
            Send via Email
          </a>
        </div>
      </form>
    </div>
  );
}
