"use client";

import Image from "next/image";
import Link from "next/link";
import { useId } from "react";
import {
  CheckRow,
  Chip,
  ChoiceCard,
  GroupLegend,
  SelectField,
  TextField,
  YesNo,
} from "@/components/invitation/fields";
import {
  disciplineOptions,
  experienceOptions,
  healthQuestions,
  heardFromOptions,
  membershipOptions,
  nationalityOptions,
  timeOptions,
} from "@/lib/invitation";
import type { HealthAnswer, InvitationValues } from "@/lib/invitation";
import { routes } from "@/lib/site";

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

function HealthRow({
  name,
  label,
  value,
  onChange,
}: {
  name: string;
  label: string;
  value: HealthAnswer;
  onChange: (value: HealthAnswer) => void;
}) {
  const detailsId = useId();
  return (
    <div className="flex flex-col gap-2.5 border-b border-line py-4 lg:gap-3">
      <div className="flex items-center justify-between gap-4">
        <span
          aria-hidden
          className="text-[15px] leading-[normal] text-wine lg:text-[16px] lg:text-ink"
        >
          {label}
        </span>
        <YesNo
          name={name}
          legend={label}
          value={value.answer}
          onValueChange={(answer) => onChange({ ...value, answer })}
        />
      </div>
      {value.answer === "yes" && (
        <>
          <label htmlFor={detailsId} className="sr-only">
            {label}: anything you’d like us to know (optional)
          </label>
          <input
            id={detailsId}
            name={`${name}Details`}
            autoComplete="off"
            value={value.details}
            onChange={(event) =>
              onChange({ ...value, details: event.target.value })
            }
            placeholder="Tell us a little more, if you wish"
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
      <p className="flex items-center gap-3 bg-sand px-4 py-3.5 text-[13px] font-light leading-[1.5] text-wine lg:mb-5 lg:gap-3.5 lg:px-5 lg:py-4 lg:leading-[normal]">
        <Image
          src="/icons/invitation-lock.svg"
          alt=""
          width={18}
          height={18}
          className="shrink-0"
        />
        Seen only by our concierge and the instructors you book with. Never by
        other members. Stored encrypted.
      </p>
      {healthQuestions.map((question) => (
        <HealthRow
          key={question.key}
          name={question.key}
          label={question.label}
          value={values.health[question.key]}
          onChange={(answer) =>
            set("health", { ...values.health, [question.key]: answer })
          }
        />
      ))}
    </div>
  );
}

export function MembershipStep({ values, set }: StepProps) {
  return (
    <div className="flex flex-col gap-6 md:gap-8 lg:gap-[clamp(40px,8svh,90px)]">
      <fieldset>
        <legend className="sr-only">Membership type</legend>
        <div className="grid gap-3 md:grid-cols-3 lg:gap-4">
          {membershipOptions.map((option) => (
            <ChoiceCard
              key={option.value}
              marker
              name="membership"
              required
              value={option.value}
              title={option.title}
              body={option.body}
              checked={values.membership === option.value}
              onSelect={(value) => set("membership", value)}
            />
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col">
        <legend className="sr-only">Agreements and preferences</legend>
        <CheckRow
          name="agreeTerms"
          required
          checked={values.agreeTerms}
          onCheckedChange={(checked) => set("agreeTerms", checked)}
        >
          I agree to the Terms of membership and the{" "}
          <Link href={routes.privacy} className="hover:underline">
            Privacy notice
          </Link>
          .
        </CheckRow>
        <CheckRow
          name="consentHealth"
          required
          checked={values.consentHealth}
          onCheckedChange={(checked) => set("consentHealth", checked)}
        >
          I consent to Forme holding the health information I shared, to keep
          my sessions safe.
        </CheckRow>
        <CheckRow
          name="newsletter"
          checked={values.newsletter}
          onCheckedChange={(checked) => set("newsletter", checked)}
        >
          I’d like to hear about faculty residencies and members’ events.
        </CheckRow>
        <CheckRow
          name="discreet"
          checked={values.discreet}
          onCheckedChange={(checked) => set("discreet", checked)}
        >
          Keep my membership discreet: use an alias, and show “Forme” in my
          calendar.
        </CheckRow>
      </fieldset>
    </div>
  );
}

const nextSteps = [
  {
    title: "A conversation",
    body: "Your concierge calls or messages on WhatsApp, at a time that suits you.",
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
