"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Lock, MapPin, MessageCircle, ShieldCheck, Video } from "lucide-react";
import {
  BOOKING_MODES,
  BOOKING_TIMES,
  DISCOVERY_CALL,
  SERVICES,
  SESSION_DETAILS,
  SITE_INFO,
} from "@/lib/content";
import { TEAM } from "@/lib/site-data";
import { Photo } from "@/components/ui/Visuals";

interface DateOption {
  iso: string;
  weekday: string;
  label: string;
  full: string;
}

const SESSION_TYPES = [
  { id: DISCOVERY_CALL.id, title: DISCOVERY_CALL.title },
  ...SERVICES.map((s) => ({ id: s.id, title: s.title })),
];

const THERAPISTS = TEAM.map((m) => ({ id: m.id, name: m.name, role: m.role, photo: m.photo, pos: m.photoPos }));

const INPUT =
  "w-full rounded-md border border-[#C2C8C2] bg-white px-3.5 py-2.5 text-[0.95rem] text-[#1C1C18] placeholder:text-[#727973] focus:outline-2 focus:outline-offset-1 focus:outline-[#4C6455] focus:border-[#4C6455]";

// Selected: soft sage fill with a primary ring. Idle: warm neutral.
const CHIP_ON = "bg-[#CEE9D6] text-[#082014] ring-2 ring-[#4C6455]";
const CHIP_OFF = "bg-[#F3EDDA] text-[#424844] hover:bg-[#E5E2DB]";

/** Next `count` bookable days, starting tomorrow and skipping Sundays. */
function nextDates(count: number): DateOption[] {
  const out: DateOption[] = [];
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  while (out.length < count) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0) continue;
    const pad = (n: number) => String(n).padStart(2, "0");
    out.push({
      iso: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`,
      weekday: d.toLocaleDateString("en-IN", { weekday: "short" }),
      label: d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
      full: d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }),
    });
  }
  return out;
}

function StepHeading({ id, step, title, aside }: { id: string; step: number; title: string; aside: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 mb-4">
      <h2 id={id} className="font-display font-bold text-lg text-[#1C1C18]">
        {step}. {title}
      </h2>
      <span className="text-xs text-[#424844] shrink-0">{aside}</span>
    </div>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-[#424844] mb-1.5">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-[#BA1A1A]">
          {error}
        </p>
      )}
    </div>
  );
}

export function BookingExperience({ initialService = "", initialTherapist = "" }: { initialService?: string; initialTherapist?: string }) {
  const [sessionId, setSessionId] = useState(
    SESSION_TYPES.some((t) => t.id === initialService) ? initialService : DISCOVERY_CALL.id
  );
  const [therapistId, setTherapistId] = useState(
    THERAPISTS.some((t) => t.id === initialTherapist) ? initialTherapist : THERAPISTS[0].id
  );
  const [mode, setMode] = useState<string>(BOOKING_MODES[0]);
  const [dates, setDates] = useState<DateOption[]>([]);
  const [dateIso, setDateIso] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [waLink, setWaLink] = useState<string | null>(null);

  // Dates depend on today's date, so compute them after mount (avoids a server/client mismatch).
  useEffect(() => {
    const options = nextDates(5);
    setDates(options);
    setDateIso(options[0].iso);
  }, []);

  const session = SESSION_TYPES.find((t) => t.id === sessionId) ?? SESSION_TYPES[0];
  const details = SESSION_DETAILS[sessionId] ?? {};
  const therapist = THERAPISTS.find((t) => t.id === therapistId) ?? THERAPISTS[0];
  const date = dates.find((d) => d.iso === dateIso);
  const clearError = (key: string) =>
    setErrors((prev) => (prev[key] ? { ...prev, [key]: "" } : prev));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found: Record<string, string> = {};
    if (name.trim().length < 2) found.name = "Please enter your name.";
    if (phone.replace(/\D/g, "").length < 10) found.phone = "Please enter a valid phone number.";
    if (email && !/^\S+@\S+\.\S+$/.test(email)) found.email = "Please enter a valid email address.";
    if (!time) found.time = "Please pick a time.";
    setErrors(found);
    const firstKey = Object.keys(found)[0];
    if (firstKey) {
      document.getElementById(firstKey === "time" ? "time-group" : `client-${firstKey}`)?.focus();
      return;
    }

    const lines = [
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      email.trim() && `Email: ${email.trim()}`,
      `Session: ${session.title}`,
      `Therapist: ${therapist.name}`,
      `Mode: ${mode}`,
      date && `Preferred slot: ${date.full}, ${time} IST`,
      note.trim() && `Note: ${note.trim()}`,
    ].filter(Boolean);
    const text = `Hello, I would like to book a session.\n\n${lines.join("\n")}`;
    const link = `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
    setWaLink(link);
    window.open(link, "_blank", "noopener,noreferrer");
  };

  const summaryRows: [string, string][] = [
    ["Session type", session.title],
    ["Therapist", therapist.name],
    ["Mode", mode],
    ["Date & time", date ? `${date.full}${time ? ` · ${time}` : ""}` : "Choose a date"],
  ];
  if (details.duration) summaryRows.push(["Duration", details.duration]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      {/* Booking form / confirmation */}
      <div className="lg:col-span-7">
        {waLink ? (
          <div role="status" className="bg-[#CEE9D6] text-[#082014] rounded-md p-6 sm:p-8">
            <CheckCircle2 className="w-8 h-8 text-[#4C6455]" aria-hidden="true" />
            <h2 className="mt-4 font-display font-bold text-2xl">Your request is ready to send</h2>
            <p className="mt-2 max-w-[52ch] leading-relaxed text-[#344C3E]">
              We opened WhatsApp with your details filled in. Press send there, and our team will
              reply to confirm your session. If nothing opened, use the button below.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#2F6B4F] hover:bg-[#245640] text-white font-medium px-6 py-3 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Open WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setWaLink(null)}
                className="inline-flex items-center rounded-full px-6 py-3 font-medium hover:bg-white/60 transition-colors cursor-pointer"
              >
                Edit details
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="bg-white rounded-md p-6 md:p-8 space-y-9">
            {/* 1. Session type */}
            <div>
              <StepHeading id="step-session" step={1} title="Choose your session type" aside="Step 1 of 5" />
              <div role="radiogroup" aria-labelledby="step-session" className="flex flex-wrap gap-2.5">
                {SESSION_TYPES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="radio"
                    aria-checked={t.id === sessionId}
                    onClick={() => setSessionId(t.id)}
                    className={`px-4 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                      t.id === sessionId ? CHIP_ON : CHIP_OFF
                    }`}
                  >
                    {t.title}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Therapist */}
            <div>
              <StepHeading id="step-therapist" step={2} title="Choose your therapist" aside="Step 2 of 5" />
              <div role="radiogroup" aria-labelledby="step-therapist" className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {THERAPISTS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="radio"
                    aria-checked={t.id === therapistId}
                    onClick={() => setTherapistId(t.id)}
                    className={`flex items-center gap-3 rounded-md p-3 text-left transition-colors cursor-pointer ${
                      t.id === therapistId ? CHIP_ON : CHIP_OFF
                    }`}
                  >
                    <Photo src={t.photo} position={t.pos} alt={t.name} circle label="" className="w-14 h-14 shrink-0" />
                    <span>
                      <span className="block font-display font-bold text-sm leading-tight">{t.name}</span>
                      <span className="block mt-0.5 text-xs leading-snug opacity-80">{t.role}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Mode */}
            <div>
              <StepHeading id="step-mode" step={3} title="Select your preferred mode" aside="Step 3 of 5" />
              <div
                role="radiogroup"
                aria-labelledby="step-mode"
                className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 bg-[#F6F3EC] p-1.5 rounded-md"
              >
                {BOOKING_MODES.map((m) => (
                  <button
                    key={m}
                    type="button"
                    role="radio"
                    aria-checked={m === mode}
                    onClick={() => setMode(m)}
                    className={`flex items-center justify-center gap-2.5 py-3 px-4 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                      m === mode ? "bg-white text-[#1C1C18]" : "text-[#424844] hover:text-[#1C1C18]"
                    }`}
                  >
                    {m === "Online Video" ? (
                      <Video className="w-[18px] h-[18px] text-[#4C6455]" aria-hidden="true" />
                    ) : (
                      <MapPin className="w-[18px] h-[18px] text-[#4C6455]" aria-hidden="true" />
                    )}
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Date & time */}
            <div>
              <StepHeading id="step-when" step={4} title="Pick a date & time" aside="IST (India Standard Time)" />
              <div role="radiogroup" aria-label="Date" className="grid grid-cols-3 sm:grid-cols-5 gap-2.5 mb-5 min-h-[4.25rem]">
                {dates.map((d) => (
                  <button
                    key={d.iso}
                    type="button"
                    role="radio"
                    aria-checked={d.iso === dateIso}
                    onClick={() => setDateIso(d.iso)}
                    className={`py-3 px-2 rounded-md text-center transition-colors cursor-pointer ${
                      d.iso === dateIso ? CHIP_ON : CHIP_OFF
                    }`}
                  >
                    <span className="block text-[0.7rem] font-medium uppercase tracking-wide">{d.weekday}</span>
                    <span className="block font-display font-bold">{d.label}</span>
                  </button>
                ))}
              </div>
              <div
                id="time-group"
                tabIndex={-1}
                role="radiogroup"
                aria-label="Time"
                aria-describedby={errors.time ? "time-error" : undefined}
                className="flex flex-wrap gap-2.5"
              >
                {BOOKING_TIMES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    role="radio"
                    aria-checked={t === time}
                    onClick={() => {
                      setTime(t);
                      clearError("time");
                    }}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                      t === time ? CHIP_ON : CHIP_OFF
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              {errors.time && (
                <p id="time-error" role="alert" className="mt-2 text-sm text-[#BA1A1A]">
                  {errors.time}
                </p>
              )}
            </div>

            {/* 4. Details */}
            <div className="space-y-4">
              <StepHeading id="step-details" step={5} title="Your details" aside="Step 5 of 5" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field id="client-name" label="Full name" error={errors.name}>
                  <input
                    id="client-name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g., Aarav Mehta"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      clearError("name");
                    }}
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? "client-name-error" : undefined}
                    className={INPUT}
                  />
                </Field>
                <Field id="client-phone" label="Phone / WhatsApp" error={errors.phone}>
                  <input
                    id="client-phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      clearError("phone");
                    }}
                    aria-invalid={errors.phone ? true : undefined}
                    aria-describedby={errors.phone ? "client-phone-error" : undefined}
                    className={INPUT}
                  />
                </Field>
              </div>
              <Field id="client-email" label="Email address (optional)" error={errors.email}>
                <input
                  id="client-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearError("email");
                  }}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? "client-email-error" : undefined}
                  className={INPUT}
                />
              </Field>
              <Field id="client-note" label="Optional brief note (what brings you here?)">
                <textarea
                  id="client-note"
                  rows={3}
                  placeholder="Share only what feels comfortable..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className={`${INPUT} resize-none`}
                />
              </Field>

              <div className="flex items-start gap-3 bg-[#F4DCBF]/60 rounded-md p-4">
                <Lock className="w-[18px] h-[18px] text-[#716049] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm text-[#716049] leading-relaxed">
                  Your details are strictly confidential and protected under RCI clinical ethics.
                  Nothing is shared without your explicit consent.
                </p>
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#2F6B4F] hover:bg-[#245640] text-white font-display font-bold text-lg py-4 px-6 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                Confirm booking on WhatsApp
              </button>
              <p className="mt-3 text-center text-sm text-[#424844]">
                This opens WhatsApp with your request ready to send. Our team confirms the final time.
              </p>
            </div>
          </form>
        )}
      </div>

      {/* Sticky summary */}
      <aside aria-label="Booking summary" className="lg:col-span-5 lg:sticky lg:top-24">
        <div className="bg-white rounded-md overflow-hidden">
          <div className="flex items-center gap-4 p-6 bg-[#F6F3EC]">
            <Photo src={therapist.photo} position={therapist.pos} alt={`Portrait of ${therapist.name}`} circle label="" className="w-16 h-16 shrink-0" />
            <div>
              <p className="font-display font-bold text-lg text-[#1C1C18]">{therapist.name}</p>
              <p className="text-sm text-[#424844]">RCI-Licensed Psychologist</p>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#424844]">
                Booking summary
              </h2>
              <dl className="mt-3 divide-y divide-[#1C1C18]/10">
                {summaryRows.map(([label, value]) => (
                  <div key={label} className="flex items-start justify-between gap-4 py-3">
                    <dt className="text-sm text-[#424844]">{label}</dt>
                    <dd className="text-sm font-medium text-[#1C1C18] text-right">{value}</dd>
                  </div>
                ))}
                <div className="flex items-start justify-between gap-4 py-3">
                  <dt className="text-sm text-[#424844]">Session fee</dt>
                  <dd className="text-sm font-semibold text-[#4C6455] text-right">
                    {details.fee ?? "Confirmed by our team"}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-[18px] h-[18px] text-[#4C6455] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-[#1C1C18]">Gurugram clinic</p>
                <p className="mt-0.5 text-sm text-[#424844] leading-relaxed">{SITE_INFO.address}</p>
              </div>
            </div>

            <p className="flex items-center justify-center gap-2 text-xs text-[#424844]">
              <ShieldCheck className="w-4 h-4 text-[#4C6455]" aria-hidden="true" />
              100% confidential · RCI-licensed
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
