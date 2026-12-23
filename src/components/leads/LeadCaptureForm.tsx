"use client";

import { useState, type FormEvent } from "react";

interface LeadCaptureFormProps {
  defaultInquiryType?: "table" | "banquet";
}

export function LeadCaptureForm({
  defaultInquiryType = "banquet",
}: LeadCaptureFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setMessage("");

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      inquiryType: formData.get("inquiryType"),
      eventDate: formData.get("eventDate"),
      guests: formData.get("guests"),
      notes: formData.get("notes"),
    };

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to submit request");
      }
      setStatus("success");
      setMessage(
        "Thank you! Our team at Tabla Restaurant & Banquet will call you shortly."
      );
      e.currentTarget.reset();
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error ? err.message : "Something went wrong. Please call us."
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-sm border border-gold/30 bg-surface p-6 shadow-lg"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="lead-name" className="block text-xs font-semibold uppercase tracking-wider text-muted">
            Full Name *
          </label>
          <input
            id="lead-name"
            name="name"
            type="text"
            required
            placeholder="Your name"
            className="mt-1 w-full rounded-sm border border-gold/30 bg-background px-3 py-2 text-sm focus:border-gold focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="lead-phone" className="block text-xs font-semibold uppercase tracking-wider text-muted">
            Phone Number *
          </label>
          <input
            id="lead-phone"
            name="phone"
            type="tel"
            required
            placeholder="e.g. 98480 12345"
            className="mt-1 w-full rounded-sm border border-gold/30 bg-background px-3 py-2 text-sm focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="lead-type" className="block text-xs font-semibold uppercase tracking-wider text-muted">
            Booking Type
          </label>
          <select
            id="lead-type"
            name="inquiryType"
            defaultValue={defaultInquiryType}
            className="mt-1 w-full rounded-sm border border-gold/30 bg-background px-3 py-2 text-sm focus:border-gold focus:outline-none"
          >
            <option value="banquet">Banquet / Party Hall</option>
            <option value="table">Table Reservation</option>
            <option value="catering">Event Catering</option>
          </select>
        </div>
        <div>
          <label htmlFor="lead-date" className="block text-xs font-semibold uppercase tracking-wider text-muted">
            Preferred Date
          </label>
          <input
            id="lead-date"
            name="eventDate"
            type="date"
            className="mt-1 w-full rounded-sm border border-gold/30 bg-background px-3 py-2 text-sm focus:border-gold focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="lead-guests" className="block text-xs font-semibold uppercase tracking-wider text-muted">
            Guest Count
          </label>
          <input
            id="lead-guests"
            name="guests"
            type="number"
            min={1}
            placeholder="e.g. 50"
            className="mt-1 w-full rounded-sm border border-gold/30 bg-background px-3 py-2 text-sm focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="lead-notes" className="block text-xs font-semibold uppercase tracking-wider text-muted">
          Event Details / Special Requests
        </label>
        <textarea
          id="lead-notes"
          name="notes"
          rows={3}
          placeholder="Birthday, engagement, corporate lunch, or dining preferences..."
          className="mt-1 w-full rounded-sm border border-gold/30 bg-background px-3 py-2 text-sm focus:border-gold focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-sm bg-burgundy px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-burgundy/90 disabled:opacity-60"
      >
        {status === "submitting" ? "Sending Request..." : "Request Instant Callback"}
      </button>

      {message && (
        <p
          role="status"
          className={`text-sm ${
            status === "success" ? "text-emerald-700" : "text-red-700"
          }`}
        >
          {message}
        </p>
      )}
    </form>
  );
}
