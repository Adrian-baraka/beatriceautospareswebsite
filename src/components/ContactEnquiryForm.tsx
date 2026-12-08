"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import {
  buildGeneralEnquiryMessage,
  buildWhatsAppUrl,
} from "@/config/business";

export function ContactEnquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [enquiry, setEnquiry] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !phone.trim() || !enquiry.trim()) {
      setError("Please fill in your name, phone number, and enquiry details.");
      return;
    }

    const message = buildGeneralEnquiryMessage(
      name.trim(),
      phone.trim(),
      enquiry.trim()
    );
    const url = buildWhatsAppUrl(message);
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-lg border border-line bg-surface p-6 sm:p-8"
    >
      <div>
        <h2 className="font-display text-xl font-bold text-ink">
          Send an Enquiry
        </h2>
        <p className="mt-1 text-sm text-muted">
          Enter your details below to send your enquiry directly to Beatrice
          Autospares on WhatsApp.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {submittedUrl && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <div>
            <p className="font-medium">
              Your enquiry is ready in WhatsApp.
            </p>
            <p className="mt-0.5 text-xs">
              If WhatsApp did not open automatically,{" "}
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline"
              >
                click here to open the chat
              </a>
              .
            </p>
          </div>
        </div>
      )}

      <div>
        <label
          htmlFor="contact-name"
          className="block text-sm font-medium text-ink"
        >
          Your Name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. John Mushi"
          className="mt-1.5 w-full rounded-md border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-copper focus:bg-surface focus:outline-none focus:ring-1 focus:ring-copper"
        />
      </div>

      <div>
        <label
          htmlFor="contact-phone"
          className="block text-sm font-medium text-ink"
        >
          Phone Number
        </label>
        <input
          id="contact-phone"
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="e.g. 0767 000 000"
          className="mt-1.5 w-full rounded-md border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-copper focus:bg-surface focus:outline-none focus:ring-1 focus:ring-copper"
        />
      </div>

      <div>
        <label
          htmlFor="contact-enquiry"
          className="block text-sm font-medium text-ink"
        >
          Part or Service Enquiry
        </label>
        <textarea
          id="contact-enquiry"
          rows={4}
          required
          value={enquiry}
          onChange={(e) => setEnquiry(e.target.value)}
          placeholder="Include your vehicle make, model, year, and the spare part or service you need..."
          className="mt-1.5 w-full rounded-md border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-copper focus:bg-surface focus:outline-none focus:ring-1 focus:ring-copper"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-whatsapp px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
      >
        <MessageCircle className="h-4 w-4" />
        Send via WhatsApp
        <Send className="h-3.5 w-3.5" />
      </button>
    </form>
  );
}
