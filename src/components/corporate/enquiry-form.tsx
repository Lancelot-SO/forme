"use client";

import Image from "next/image";
import { useState, type FormEvent, type ReactNode } from "react";
import { CtaArrow } from "@/components/cta";

type Enquiry = {
  name: string;
  organisation: string;
  email: string;
  whatsapp: string;
  type: string;
  month: string;
  guests: string;
  message: string;
  consent: boolean;
};

const empty: Enquiry = {
  name: "",
  organisation: "",
  email: "",
  whatsapp: "",
  type: "",
  month: "",
  guests: "",
  message: "",
  consent: false,
};

// Placeholder option lists: the design only shows the closed selects.
const enquiryTypes = [
  "Corporate wellness",
  "Bridal mornings",
  "Birthday experiences",
  "The studio, held for you",
];
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const guestCounts = ["Up to 6", "6–8", "8–10", "More than 10"];

async function submitEnquiry(enquiry: Enquiry): Promise<void> {
  // TODO: POST to the API once the backend exists
  void enquiry;
}

const labelClass = "eyebrow text-[10px] tracking-[0.26em] text-taupe";
const controlClass =
  "w-full rounded-none border-b border-line bg-transparent pb-3 text-[16px] font-light lg:text-[17px] leading-[normal] outline-none placeholder:text-[#b5a898] focus-visible:border-wine";

function Field({
  id,
  label,
  className = "",
  children,
}: {
  id: string;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      {children}
    </div>
  );
}

function Select({
  id,
  value,
  onChange,
  placeholder,
  options,
  required,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        name={id}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className={`${controlClass} cursor-pointer appearance-none pr-6 ${
          value ? "text-wine" : "text-[#b5a898]"
        }`}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o} className="text-wine">
            {o}
          </option>
        ))}
      </select>
      <Image
        src="/icons/corporate-chevron.svg"
        alt=""
        width={16}
        height={16}
        className="pointer-events-none absolute right-0 top-[3px]"
      />
    </div>
  );
}

export function EnquiryForm() {
  const [values, setValues] = useState<Enquiry>(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const set = <K extends keyof Enquiry>(key: K, value: Enquiry[K]) =>
    setValues((v) => ({ ...v, [key]: value }));

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    await submitEnquiry(values);
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-4">
        <p className="font-serif text-[clamp(28px,2.31vw,40px)] leading-[1.1] tracking-[-0.01em] text-wine">
          Thank you.
        </p>
        <p className="max-w-[420px] text-[15px] font-light leading-[1.7] text-taupe">
          Our concierge replies within one working day, by email or WhatsApp,
          and will suggest a time to talk.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid items-start gap-x-8 gap-y-7 md:grid-cols-2 lg:gap-x-10 lg:gap-y-9"
    >
      <Field id="name" label="Full name">
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          placeholder="Your name"
          value={values.name}
          onChange={(e) => set("name", e.target.value)}
          className={`${controlClass} text-wine`}
        />
      </Field>
      <Field id="organisation" label="Organisation (optional)">
        <input
          id="organisation"
          name="organisation"
          type="text"
          autoComplete="organization"
          placeholder="Company"
          value={values.organisation}
          onChange={(e) => set("organisation", e.target.value)}
          className={`${controlClass} text-wine`}
        />
      </Field>
      <Field id="email" label="Email">
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="name@domain.com"
          value={values.email}
          onChange={(e) => set("email", e.target.value)}
          className={`${controlClass} text-wine`}
        />
      </Field>
      <Field id="whatsapp" label="WhatsApp">
        <input
          id="whatsapp"
          name="whatsapp"
          type="tel"
          autoComplete="tel"
          required
          placeholder="+233"
          value={values.whatsapp}
          onChange={(e) => set("whatsapp", e.target.value)}
          className={`${controlClass} text-wine`}
        />
      </Field>
      <Field id="type" label="Type of enquiry">
        <Select
          id="type"
          value={values.type}
          onChange={(v) => set("type", v)}
          placeholder="Choose one"
          options={enquiryTypes}
          required
        />
      </Field>
      <Field id="month" label="Preferred month">
        <Select
          id="month"
          value={values.month}
          onChange={(v) => set("month", v)}
          placeholder="Choose a month"
          options={months}
        />
      </Field>
      <Field id="guests" label="Number of guests" className="md:col-start-1">
        <Select
          id="guests"
          value={values.guests}
          onChange={(v) => set("guests", v)}
          placeholder="For events"
          options={guestCounts}
        />
      </Field>
      <Field id="message" label="Message" className="md:col-span-2">
        <textarea
          id="message"
          name="message"
          rows={1}
          placeholder="A few lines about the occasion"
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
          className={`${controlClass} field-sizing-content resize-none text-wine`}
        />
      </Field>

      <label className="flex items-center gap-3 max-md:-mt-1 md:col-span-2">
        <span className="relative flex size-[18px] shrink-0">
          <input
            type="checkbox"
            name="consent"
            required
            checked={values.consent}
            onChange={(e) => set("consent", e.target.checked)}
            className="peer size-full cursor-pointer appearance-none rounded-none border border-taupe bg-white checked:border-wine checked:bg-wine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine"
          />
          <svg
            aria-hidden
            viewBox="0 0 18 18"
            fill="none"
            className="pointer-events-none absolute inset-0 opacity-0 peer-checked:opacity-100"
          >
            <path
              d="M4.5 9.5l3 3 6-7"
              stroke="#f9f6ee"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className="text-[13px] font-light text-taupe">
          I agree to Forme contacting me about this enquiry.
        </span>
      </label>

      <div className="max-md:-mt-1 md:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex cursor-pointer items-center bg-wine px-7 py-[18px] text-ivory disabled:opacity-60"
        >
          <span className="eyebrow whitespace-nowrap text-[11px] tracking-[0.24em]">
            Send enquiry
          </span>
          <CtaArrow />
        </button>
      </div>
    </form>
  );
}
