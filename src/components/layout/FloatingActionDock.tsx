"use client";

import { useState } from "react";
import { Phone, CalendarCheck, MessageCircle, X } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { LeadCaptureForm } from "@/components/leads/LeadCaptureForm";

export function FloatingActionDock() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      {/* Desktop Floating Action Dock (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 sm:flex">
        <a
          href={SITE_CONFIG.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Tabla Restaurant & Banquet"
          className="flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-700 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-emerald-600"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>

        <a
          href={SITE_CONFIG.phoneHref}
          aria-label={`Call Tabla Restaurant at ${SITE_CONFIG.phoneFormatted}`}
          className="flex items-center gap-2.5 rounded-full border border-gold/60 bg-surface-dark px-5 py-3 text-xs font-semibold uppercase tracking-wider text-gold shadow-xl transition-transform hover:-translate-y-0.5 hover:bg-black"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
          <Phone className="h-4 w-4 text-gold" />
          <span>Call {SITE_CONFIG.phone}</span>
        </a>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 rounded-full bg-burgundy px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-xl transition-transform hover:-translate-y-0.5 hover:bg-burgundy/90"
        >
          <CalendarCheck className="h-4 w-4 text-gold-light" />
          <span>Book Banquet Hall</span>
        </button>
      </div>

      {/* Mobile Sticky Bottom Conversion Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-gold/30 bg-surface-dark text-white shadow-2xl sm:hidden">
        <a
          href={SITE_CONFIG.phoneHref}
          className="flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-gold"
        >
          <Phone className="h-4 w-4" />
          <span>Call Now</span>
        </a>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="flex flex-col items-center justify-center gap-1 bg-burgundy py-2.5 text-[11px] font-semibold uppercase tracking-wider text-white"
        >
          <CalendarCheck className="h-4 w-4 text-gold-light" />
          <span>Book Banquet</span>
        </button>
        <a
          href={SITE_CONFIG.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-400"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* Quick Banquet Booking Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-banquet-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-sm border border-gold/40 bg-background p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close booking modal"
              className="absolute right-4 top-4 rounded-sm p-1 text-muted hover:bg-gold/10 hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">
              Instant Banquet &amp; Table Desk
            </p>
            <h2
              id="quick-banquet-modal-title"
              className="mt-1 font-serif text-2xl font-bold text-burgundy"
            >
              Book Tabla Banquet Hall
            </h2>
            <p className="mt-1 text-xs text-muted">
              Request availability &amp; per-plate pricing, or call{" "}
              <a
                href={SITE_CONFIG.phoneHref}
                className="font-semibold text-burgundy underline"
              >
                {SITE_CONFIG.phoneFormatted}
              </a>{" "}
              directly.
            </p>

            <div className="mt-4">
              <LeadCaptureForm defaultInquiryType="banquet" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
