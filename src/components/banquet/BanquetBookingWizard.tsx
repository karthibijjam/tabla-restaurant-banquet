"use client";

import { useState, type FormEvent } from "react";
import {
  Phone,
  Users,
  Sparkles,
  CheckCircle2,
  MessageCircle,
  Calendar,
  Clock,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

const HALL_OPTIONS = [
  {
    id: "royal-darbar",
    name: "Royal Darbar Banquet Hall",
    capacity: "150 – 300 Guests",
    minGuests: 150,
    maxGuests: 300,
    bestFor: "Weddings, Receptions & Grand Sangeet",
  },
  {
    id: "nizam-hall",
    name: "Nizam Celebration Hall",
    capacity: "60 – 150 Guests",
    minGuests: 60,
    maxGuests: 150,
    bestFor: "Engagements, Birthdays & Anniversaries",
  },
  {
    id: "executive-lounge",
    name: "Executive Dining Lounge",
    capacity: "25 – 60 Guests",
    minGuests: 25,
    maxGuests: 60,
    bestFor: "Corporate Meets, Naming Ceremonies & Family Dinners",
  },
] as const;

const EVENT_TYPES = [
  "Wedding / Reception",
  "Engagement / Sangeet",
  "Birthday / Naming Ceremony",
  "Corporate Event / Seminar",
  "Family Get-Together",
] as const;

const PACKAGE_TIERS = [
  {
    id: "classic-veg",
    name: "Classic Veg Feast",
    pricePerPlate: 550,
    highlights: "2 Starters • 3 Main Curries • Veg Biryani • Breads • Dessert",
  },
  {
    id: "royal-mixed",
    name: "Royal Veg & Non-Veg Feast",
    pricePerPlate: 750,
    highlights:
      "3 Starters • Hyderabadi Chicken Dum Biryani • 4 Curries • 2 Desserts",
  },
  {
    id: "grand-nizami",
    name: "Grand Hyderabadi Nizami Banquet",
    pricePerPlate: 950,
    highlights:
      "4 Starters • Mutton & Chicken Dum Biryani • Live Counter • Royal Desserts",
  },
] as const;

const ADDON_OPTIONS = [
  "Floral Stage & Backdrop Decor",
  "DJ, Sound & Mic Setup",
  "Live Chaat / Pani Puri Counter",
  "Dedicated Valet Parking",
] as const;

export function BanquetBookingWizard() {
  const [selectedHall, setSelectedHall] = useState<string>(HALL_OPTIONS[0].name);
  const [eventType, setEventType] = useState<string>(EVENT_TYPES[0]);
  const [packageId, setPackageId] = useState<string>(PACKAGE_TIERS[1].id);
  const [guests, setGuests] = useState<number>(120);
  const [timeSlot, setTimeSlot] = useState<string>("Dinner (7:00 PM – 11:00 PM)");
  const [eventDate, setEventDate] = useState<string>("");
  const [addons, setAddons] = useState<string[]>([]);
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const activePackage =
    PACKAGE_TIERS.find((p) => p.id === packageId) ?? PACKAGE_TIERS[1];
  const estimatedTotal = guests * activePackage.pricePerPlate;

  function toggleAddon(addon: string) {
    setAddons((prev) =>
      prev.includes(addon) ? prev.filter((a) => a !== addon) : [...prev, addon]
    );
  }

  function handleHallChange(hallName: string) {
    setSelectedHall(hallName);
    const hall = HALL_OPTIONS.find((h) => h.name === hallName);
    if (hall) {
      setGuests((prev) =>
        Math.min(hall.maxGuests, Math.max(hall.minGuests, prev))
      );
    }
  }

  const whatsappSummaryUrl = `https://wa.me/917842593399?text=${encodeURIComponent(
    `Hello Tabla Banquet Desk,\nI would like to book ${selectedHall} for ${eventType}.\nGuests: ${guests}\nPackage: ${activePackage.name} (₹${activePackage.pricePerPlate}/plate)\nDate: ${eventDate || "Flexible"}\nSlot: ${timeSlot}\nAdd-ons: ${addons.length ? addons.join(", ") : "None"}\nName: ${name || "Guest"} (${phone || "N/A"})`
  )}`;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          inquiryType: "banquet",
          eventType,
          hallName: selectedHall,
          packageTier: `${activePackage.name} (₹${activePackage.pricePerPlate}/plate)`,
          timeSlot,
          eventDate,
          guests,
          addons,
          estimatedBudget: `₹${estimatedTotal.toLocaleString("en-IN")}`,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to submit banquet inquiry.");
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please call us directly."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-sm border border-gold/40 bg-surface p-8 text-center shadow-xl">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-700" />
        <h3 className="mt-4 font-serif text-2xl font-bold text-burgundy">
          Banquet Inquiry Received!
        </h3>
        <p className="mt-2 text-sm text-muted">
          Thank you, <strong className="text-foreground">{name}</strong>. Our
          Banquet Manager has received your request for{" "}
          <strong className="text-foreground">{selectedHall}</strong> ({guests}{" "}
          guests, estimated ₹{estimatedTotal.toLocaleString("en-IN")}).
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-2 rounded-sm bg-burgundy px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-burgundy/90"
          >
            <Phone className="h-4 w-4 text-gold-light" />
            <span>Call Manager ({SITE_CONFIG.phone})</span>
          </a>
          <a
            href={whatsappSummaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm bg-emerald-700 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-emerald-600"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Send Quote on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="rounded-sm border border-gold/50 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-foreground hover:bg-gold/10"
          >
            Modify Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8 rounded-sm border border-gold/35 bg-surface p-6 shadow-xl sm:p-8"
    >
      {/* Step 1: Select Banquet Hall */}
      <div>
        <h3 className="flex items-center gap-2 font-serif text-xl font-bold text-burgundy">
          <Sparkles className="h-5 w-5 text-gold" />
          <span>1. Choose Your Banquet Hall</span>
        </h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {HALL_OPTIONS.map((hall) => {
            const active = selectedHall === hall.name;
            return (
              <button
                key={hall.id}
                type="button"
                onClick={() => handleHallChange(hall.name)}
                className={`rounded-sm border p-4 text-left transition-all ${
                  active
                    ? "border-burgundy bg-burgundy/5 ring-1 ring-burgundy"
                    : "border-gold/25 bg-background/60 hover:border-gold"
                }`}
              >
                <p className="font-serif text-base font-bold text-foreground">
                  {hall.name}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-burgundy">
                  <Users className="h-3.5 w-3.5" />
                  <span>{hall.capacity}</span>
                </p>
                <p className="mt-1.5 text-xs text-muted">{hall.bestFor}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: Event Type & Guest Count */}
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="block font-serif text-lg font-bold text-burgundy">
            2. Event Type
          </label>
          <div className="mt-3 flex flex-wrap gap-2">
            {EVENT_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setEventType(type)}
                className={`rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors ${
                  eventType === type
                    ? "border-burgundy bg-burgundy text-white"
                    : "border-gold/30 bg-background text-foreground hover:border-gold"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="wizard-guests"
              className="font-serif text-lg font-bold text-burgundy"
            >
              3. Expected Guests
            </label>
            <span className="rounded-sm bg-gold/20 px-2.5 py-1 text-xs font-bold text-burgundy">
              {guests} Guests
            </span>
          </div>
          <input
            id="wizard-guests"
            type="range"
            min={25}
            max={300}
            step={5}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="mt-4 w-full accent-burgundy"
          />
          <div className="mt-1 flex justify-between text-[11px] text-muted">
            <span>25</span>
            <span>100</span>
            <span>200</span>
            <span>300+</span>
          </div>
        </div>
      </div>

      {/* Step 3: Catering Package Tier */}
      <div>
        <h3 className="font-serif text-lg font-bold text-burgundy">
          4. Select Catering Package
        </h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {PACKAGE_TIERS.map((pkg) => {
            const active = packageId === pkg.id;
            return (
              <button
                key={pkg.id}
                type="button"
                onClick={() => setPackageId(pkg.id)}
                className={`rounded-sm border p-4 text-left transition-all ${
                  active
                    ? "border-burgundy bg-burgundy/5 ring-1 ring-burgundy"
                    : "border-gold/25 bg-background/60 hover:border-gold"
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-serif text-sm font-bold text-foreground">
                    {pkg.name}
                  </p>
                  <span className="text-xs font-bold text-burgundy">
                    ₹{pkg.pricePerPlate}/plate
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-muted">{pkg.highlights}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 4: Date, Time Slot & Add-ons */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="wizard-date"
              className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted"
            >
              <Calendar className="h-3.5 w-3.5 text-gold" />
              <span>Event Date</span>
            </label>
            <input
              id="wizard-date"
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="mt-1.5 w-full rounded-sm border border-gold/30 bg-background px-3 py-2 text-sm focus:border-gold focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="wizard-slot"
              className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted"
            >
              <Clock className="h-3.5 w-3.5 text-gold" />
              <span>Time Slot</span>
            </label>
            <select
              id="wizard-slot"
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
              className="mt-1.5 w-full rounded-sm border border-gold/30 bg-background px-3 py-2 text-sm focus:border-gold focus:outline-none"
            >
              <option value="Lunch (12:00 PM – 4:00 PM)">
                Lunch (12 PM – 4 PM)
              </option>
              <option value="Dinner (7:00 PM – 11:00 PM)">
                Dinner (7 PM – 11 PM)
              </option>
              <option value="Full Day Event">Full Day Event</option>
            </select>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            Optional Banquet Add-Ons
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {ADDON_OPTIONS.map((addon) => (
              <label
                key={addon}
                className="flex cursor-pointer items-center gap-2 rounded-sm border border-gold/20 bg-background/60 px-2.5 py-2 text-xs text-foreground"
              >
                <input
                  type="checkbox"
                  checked={addons.includes(addon)}
                  onChange={() => toggleAddon(addon)}
                  className="accent-burgundy"
                />
                <span>{addon}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Live Estimate Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-gold/40 bg-surface-dark px-5 py-4 text-background">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold">
            Estimated Catering Package
          </p>
          <p className="font-serif text-2xl font-bold text-white">
            ₹{estimatedTotal.toLocaleString("en-IN")}
            <span className="ml-2 text-xs font-normal text-background/70">
              ({guests} guests × ₹{activePackage.pricePerPlate})
            </span>
          </p>
        </div>
        <a
          href={SITE_CONFIG.phoneHref}
          className="inline-flex items-center gap-2 rounded-sm border border-gold bg-gold px-4 py-2 text-xs font-semibold uppercase tracking-wider text-surface-dark hover:bg-gold-light"
        >
          <Phone className="h-3.5 w-3.5" />
          <span>Discuss Custom Quote: {SITE_CONFIG.phone}</span>
        </a>
      </div>

      {/* Step 5: Contact Details */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="wizard-name"
            className="block text-xs font-semibold uppercase tracking-wider text-muted"
          >
            Your Name *
          </label>
          <input
            id="wizard-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="mt-1 w-full rounded-sm border border-gold/30 bg-background px-3 py-2 text-sm focus:border-gold focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="wizard-phone"
            className="block text-xs font-semibold uppercase tracking-wider text-muted"
          >
            Phone Number *
          </label>
          <input
            id="wizard-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 98480 12345"
            className="mt-1 w-full rounded-sm border border-gold/30 bg-background px-3 py-2 text-sm focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="wizard-notes"
          className="block text-xs font-semibold uppercase tracking-wider text-muted"
        >
          Additional Notes (Menu customization, decor theme, etc.)
        </label>
        <textarea
          id="wizard-notes"
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Any specific dish requests or hall setup preferences..."
          className="mt-1 w-full rounded-sm border border-gold/30 bg-background px-3 py-2 text-sm focus:border-gold focus:outline-none"
        />
      </div>

      {errorMsg && (
        <p role="alert" className="text-sm text-red-700">
          {errorMsg}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="flex-1 rounded-sm bg-burgundy px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-burgundy/90 disabled:opacity-60"
        >
          {status === "submitting"
            ? "Locking Inquiry..."
            : "Lock Banquet Quote & Request Callback"}
        </button>
        <a
          href={whatsappSummaryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-sm border border-emerald-700 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-emerald-800 hover:bg-emerald-50"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp Quote</span>
        </a>
      </div>
    </form>
  );
}
