"use client";

import Image from "next/image";
import { useId } from "react";
import {
  Chip,
  ChoiceCard,
  GroupLegend,
  SelectField,
  TextField,
  TickRow,
  YesNo,
} from "@/components/invitation/fields";
import {
  consents,
  declarations,
  disciplineOptions,
  experienceOptions,
  healthQuestions,
  heardFromOptions,
  nationalityOptions,
  timeOptions,
} from "@/lib/invitation";
import type { HealthAnswer, InvitationValues } from "@/lib/invitation";

export type StepProps = {
  values: InvitationValues;
  set: <K extends keyof InvitationValues>(
    key: K,
    value: InvitationValues[K],
  ) => void;
};

// Example values from the design are shown as placeholders only.
export function AboutYouStep({ values, set }: StepProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 md:gap-x-8 md:gap-y-7 lg:gap-x-10 lg:gap-y-[34px]">
      <TextField
        label="Full name"
        name="fullName"
        autoComplete="name"
        required
        placeholder="Your full name"
        value={values.fullName}
        onValueChange={(value) => set("fullName", value)}
      />
      <TextField
        label="Preferred name"
        name="preferredName"
        autoComplete="nickname"
        required
        placeholder="What we should call you"
        hint="How we’ll greet you, in person and in messages."
        value={values.preferredName}
        onValueChange={(value) => set("preferredName", value)}
      />
      <TextField
        label="Email"
        name="email"
        type="email"
        inputMode="email"
        autoComplete="email"
        required
        placeholder="you@domain.com"
        value={values.email}
        onValueChange={(value) => set("email", value)}
      />
      <TextField
        label="Mobile / WhatsApp"
        name="mobile"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        required
        pattern="[+0-9 ()\-]{7,20}"
        title="A phone number, including the country code"
        placeholder="+233 24 000 0000"
        value={values.mobile}
        onValueChange={(value) => set("mobile", value)}
      />
      <SelectField
        label="Nationality"
        name="nationality"
        required
        options={nationalityOptions}
        value={values.nationality}
        onValueChange={(value) => set("nationality", value)}
      />
      <TextField
        label="Organisation and role (optional)"
        name="organisation"
        autoComplete="organization"
        placeholder="Where you work"
        value={values.organisation}
        onValueChange={(value) => set("organisation", value)}
      />
      <SelectField
        label="How did you hear of Forme?"
        name="heardFrom"
        required
        options={heardFromOptions}
        value={values.heardFrom}
        onValueChange={(value) => set("heardFrom", value)}
      />
      <TextField
        label="Invitation or referral code (optional)"
        name="referralCode"
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        placeholder="e.g. FC-2027-0142"
        hint="A code may skip the waitlist."
        value={values.referralCode}
        onValueChange={(value) => set("referralCode", value)}
      />
    </div>
  );
}

function toggled(list: string[], value: string, checked: boolean) {
  return checked ? [...list, value] : list.filter((item) => item !== value);
}

export function PracticeStep({ values, set }: StepProps) {
  return (
    <div className="flex flex-col gap-6 md:gap-7 lg:gap-[34px]">
      <fieldset>
        <GroupLegend className="mb-6 md:mb-7 lg:mb-3">Your experience</GroupLegend>
        <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4 md:items-start lg:grid-cols-2 lg:items-stretch lg:gap-3 min-[92.5rem]:grid-cols-4">
          {experienceOptions.map((option) => (
            <ChoiceCard
              key={option.value}
              name="experience"
              required
              value={option.value}
              title={option.title}
              body={option.body}
              checked={values.experience === option.value}
              onSelect={(value) => set("experience", value)}
            />
          ))}
        </div>
      </fieldset>

      <fieldset>
        <GroupLegend>Disciplines of interest</GroupLegend>
        <div className="flex flex-wrap gap-2 lg:gap-2.5">
          {disciplineOptions.map((option) => (
            <Chip
              key={option}
              name="disciplines"
              value={option}
              checked={values.disciplines.includes(option)}
              onToggle={(value, checked) =>
                set("disciplines", toggled(values.disciplines, value, checked))
              }
            />
          ))}
        </div>
      </fieldset>

      <fieldset>
        <GroupLegend>Preferred times</GroupLegend>
        <div className="flex flex-wrap gap-2 lg:gap-2.5">
          {timeOptions.map((option) => (
            <Chip
              key={option}
              name="times"
              value={option}
              checked={values.times.includes(option)}
              onToggle={(value, checked) =>
                set("times", toggled(values.times, value, checked))
              }
            />
          ))}
        </div>
      </fieldset>

      <TextField
        label="Your goals"
        name="goals"
        placeholder="What you’d like from your practice"
        value={values.goals}
        onValueChange={(value) => set("goals", value)}
      />
    </div>
  );
}

/** Sand note with the lock: who can see what the applicant is about to share. */
function PrivacyBanner({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 bg-sand px-4 py-3.5 text-[13px] font-light leading-[1.5] text-wine lg:gap-3.5 lg:px-5 lg:py-4 lg:leading-[normal]">
      <Image
        src="/icons/invitation-lock.svg"
        alt=""
        width={18}
        height={18}
        className="shrink-0"
      />
      {children}
    </p>
  );
}

function HealthRow({
  number,
  name,
  label,
  value,
  onChange,
}: {
  number: number;
  name: string;
  label: string;
  value: HealthAnswer;
  onChange: (value: HealthAnswer) => void;
}) {
  const detailsId = useId();
  return (
    <div className="flex flex-col gap-2.5 border-b border-line py-4 lg:gap-3">
      <div className="flex items-center justify-between gap-4 lg:gap-8">
        <span
          aria-hidden
          className="flex gap-2 text-[15px] leading-[normal] text-wine lg:max-w-[680px] lg:text-[16px] lg:text-ink"
        >
          <span className="min-w-[1.25em] shrink-0">{number}.</span>
          <span>{label}</span>
        </span>
        <YesNo
          name={name}
          legend={`${number}. ${label}`}
          required
          value={value.answer}
          onValueChange={(answer) => onChange({ ...value, answer })}
        />
      </div>
      {value.answer === "yes" && (
        <>
          <label htmlFor={detailsId} className="sr-only">
            {label} Details (optional)
          </label>
          <input
            id={detailsId}
            name={`${name}Details`}
            autoComplete="off"
            value={value.details}
            onChange={(event) =>
              onChange({ ...value, details: event.target.value })
            }
            placeholder="Tell us a little more"
            className="w-full rounded-none lg:max-w-[700px] bg-transparent text-[14px] font-light leading-[normal] text-taupe outline-none placeholder:text-[#b5a898] focus-visible:shadow-[0_1px_0_0_var(--color-wine)]"
          />
        </>
      )}
    </div>
  );
}

export function HealthStep({ values, set }: StepProps) {
  return (
    <div className="flex flex-col">
      <PrivacyBanner>
        Seen only by your instructors, the general manager and, in an
        emergency, first-aid staff. Stored encrypted.
      </PrivacyBanner>
      {healthQuestions.map((question, index) => (
        <HealthRow
          key={question.key}
          number={index + 1}
          name={question.key}
          label={question.label}
          value={values.health[question.key]}
          onChange={(answer) =>
            set("health", { ...values.health, [question.key]: answer })
          }
        />
      ))}
      <TextField
        className="mt-6"
        label="Your doctor · optional"
        name="doctor"
        autoComplete="off"
        placeholder="e.g. name, clinic and phone number"
        value={values.doctor}
        onValueChange={(value) => set("doctor", value)}
      />
    </div>
  );
}

const phonePattern = "[+0-9 ()\\-]{7,20}";

export function EmergencyStep({ values, set }: StepProps) {
  return (
    <div className="flex flex-col gap-6 md:gap-7">
      <TextField
        label="Name"
        name="emergencyName"
        autoComplete="off"
        required
        placeholder="Their full name"
        value={values.emergencyName}
        onValueChange={(value) => set("emergencyName", value)}
      />
      <TextField
        label="Relationship to you"
        name="emergencyRelationship"
        autoComplete="off"
        required
        placeholder="e.g. husband, sister, friend"
        value={values.emergencyRelationship}
        onValueChange={(value) => set("emergencyRelationship", value)}
      />
      <TextField
        label="Phone number"
        name="emergencyPhone"
        type="tel"
        inputMode="tel"
        autoComplete="off"
        required
        pattern={phonePattern}
        title="A phone number, including the country code"
        placeholder="+233 24 000 0000"
        value={values.emergencyPhone}
        onValueChange={(value) => set("emergencyPhone", value)}
      />
      <TextField
        label="Second phone number · optional"
        name="emergencyPhone2"
        type="tel"
        inputMode="tel"
        autoComplete="off"
        pattern={phonePattern}
        title="A phone number, including the country code"
        placeholder="e.g. +233 20 000 0000"
        value={values.emergencyPhone2}
        onValueChange={(value) => set("emergencyPhone2", value)}
      />
    </div>
  );
}

export function DeclarationStep({ values, set }: StepProps) {
  return (
    <fieldset className="flex flex-col">
      <legend className="sr-only">Statements to confirm</legend>
      {declarations.map((item, index) => (
        <TickRow
          key={item.key}
          name={`declaration-${item.key}`}
          required
          title={`${index + 1}. ${item.title}`}
          checked={values.declarations[item.key]}
          onCheckedChange={(checked) =>
            set("declarations", { ...values.declarations, [item.key]: checked })
          }
        >
          {item.body}
        </TickRow>
      ))}
    </fieldset>
  );
}

const today = () =>
  new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export function ConsentStep({ values, set }: StepProps) {
  return (
    <div className="flex flex-col">
      <PrivacyBanner>
        Only your instructors, the general manager and, in an emergency,
        first-aid staff can see your health answers. Never shared, sold or used
        for marketing.
      </PrivacyBanner>
      <p className="pb-2 pt-4 text-[14px] font-light leading-[1.5] text-taupe">
        You can ask to see, correct or delete your information at any time
        through the concierge.
      </p>
      <fieldset className="flex flex-col">
        <legend className="sr-only">Consents</legend>
        {consents.map((item) => (
          <TickRow
            key={item.key}
            name={`consent-${item.key}`}
            required
            checked={values.consents[item.key]}
            onCheckedChange={(checked) =>
              set("consents", { ...values.consents, [item.key]: checked })
            }
          >
            {item.label}
          </TickRow>
        ))}
      </fieldset>
      <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,1fr)_200px] md:gap-8">
        <TextField
          label="Signed (type your full name)"
          name="signature"
          autoComplete="name"
          required
          placeholder="Your full name"
          value={values.signature}
          onValueChange={(value) => set("signature", value)}
        />
        {/* The date is today's: shown for the record, not editable. */}
        <TextField
          label="Date"
          name="signedOn"
          readOnly
          tabIndex={-1}
          value={today()}
          onValueChange={() => {}}
        />
      </div>
    </div>
  );
}

const nextSteps = [
  {
    title: "A conversation",
    body: "A personal reply on WhatsApp within two hours in opening hours, then a call at a time that suits you.",
  },
  {
    title: "A private tour",
    body: "You see the house, meet the team and hear the terms in person.",
  },
  {
    title: "Your member code",
    body: "Once approved, your code arrives by message. Book from day one.",
  },
];

/** "What happens next" columns and the concierge note on the Submitted step. */
export function SubmittedDetails() {
  return (
    <>
      <ol className="mt-8 grid gap-4 md:mt-9 md:grid-cols-3 md:gap-6 lg:mt-[clamp(48px,10.5svh,117px)] lg:gap-0">
        {nextSteps.map((item) => (
          <li
            key={item.title}
            className="flex flex-col gap-1.5 border-t border-line pt-[18px] lg:gap-2.5 lg:pr-8 lg:pt-6 lg:not-first:pl-7 lg:last:pr-0"
          >
            <span className="font-serif text-[24px] leading-[normal] text-wine lg:text-[clamp(22px,1.5vw,26px)]">
              {item.title}
            </span>
            <span className="text-[13px] lg:max-w-[240px] font-light leading-[1.6] text-taupe">
              {item.body}
            </span>
          </li>
        ))}
      </ol>

      <p className="mt-5 flex items-center gap-3.5 bg-linen md:mt-6 px-5 py-[18px] lg:mt-[clamp(40px,13.3svh,149px)] lg:gap-4 lg:px-6 lg:py-5">
        <span
          aria-hidden
          className="font-serif text-[26px] italic leading-[normal] text-wine lg:text-[28px]"
        >
          E
        </span>
        <span className="text-[14px] leading-[normal] text-ink">
          Efua will look after you. She’ll introduce herself on WhatsApp
          {/* The masked number is only in the desktop design. */}
          <span className="max-lg:hidden"> from +233 · · · · · · · 41</span>.
        </span>
      </p>
    </>
  );
}
