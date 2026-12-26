"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Cta } from "@/components/cta";
import { PrimaryButton } from "@/components/invitation/fields";
import { SidePanel } from "@/components/invitation/side-panel";
import {
  AboutYouStep,
  HealthStep,
  MembershipStep,
  PracticeStep,
  SubmittedDetails,
} from "@/components/invitation/steps";
import {
  initialInvitationValues,
  invitationSteps,
  submitApplication,
} from "@/lib/invitation";
import type { InvitationValues } from "@/lib/invitation";
import { routes } from "@/lib/site";

const SUBMITTED = invitationSteps.length;

// TODO: wire up once applications can be saved server-side. Nothing is stored
// yet, so this control is inert for now.
function SaveLater({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      aria-disabled="true"
      className={`shrink-0 cursor-default text-[13px] leading-[normal] text-wine ${className}`}
    >
      Save and return later
    </button>
  );
}
const stepBodies = [AboutYouStep, PracticeStep, HealthStep, MembershipStep];

/**
 * The membership application: four form steps and a confirmation, held in
 * client state so answers survive going back. Nothing is persisted anywhere.
 */
export function InvitationFlow() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState(initialInvitationValues);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const mounted = useRef(false);

  // Move focus (and the viewport) to the new step's heading.
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [step]);

  const set = useCallback(
    <K extends keyof InvitationValues>(key: K, value: InvitationValues[K]) =>
      setValues((current) => ({ ...current, [key]: value })),
    [],
  );

  // Runs only once the browser has validated the current step's fields.
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < SUBMITTED - 1) {
      setStep(step + 1);
      return;
    }
    setPending(true);
    setFailed(false);
    try {
      await submitApplication(values);
      setStep(SUBMITTED);
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  }

  const submitted = step === SUBMITTED;
  const StepBody = stepBodies[step];

  return (
    <div className="grid bg-ivory lg:min-h-svh lg:grid-cols-[minmax(0,640fr)_minmax(0,1088fr)]">
      <SidePanel step={step} />

      <main className="flex min-w-0 flex-col px-gutter-wide pb-10 pt-5 md:pb-16 md:pt-10 lg:min-h-svh lg:pb-[58px] lg:pt-14">
        {/* Mobile has no photo band: the wordmark sits above the step label. */}
        <div className="mb-5 flex items-center justify-between gap-4 md:hidden">
          <Link
            href={routes.home}
            className="font-serif text-[26px] leading-[normal] text-wine"
          >
            forme
          </Link>
          {!submitted && <SaveLater />}
        </div>
        <div className="flex min-h-[17px] items-center justify-between gap-4">
          <p className="eyebrow text-[11px] tracking-[0.26em] text-bronze lg:text-[10px] lg:tracking-[0.28em]">
            {submitted ? (
              "Submitted"
            ) : (
              <>
                Step {step + 1} of {SUBMITTED}
                {/* Mobile and tablet name the step here; desktop shows it in the side panel. */}
                <span className="lg:hidden"> · {invitationSteps[step].label}</span>
              </>
            )}
          </p>
          {!submitted && <SaveLater className="max-md:hidden" />}
        </div>
        <div aria-hidden className="mt-5 grid grid-cols-4 gap-1.5 md:mt-6 lg:mt-[23px] lg:gap-2">
          {invitationSteps.map((item, index) => (
            <span
              key={item.label}
              className={`h-0.5 ${index <= step ? "bg-wine" : "bg-line"}`}
            />
          ))}
        </div>

        {submitted ? (
          <div className="flex flex-1 flex-col">
            <p className="eyebrow mt-11 text-[11px] tracking-[0.26em] text-bronze md:mt-[60px] lg:mt-[clamp(48px,13.6svh,152px)] lg:text-[10px] lg:tracking-[0.28em]">
              Request received
            </p>
            <h1
              ref={headingRef}
              tabIndex={-1}
              className="mt-5 break-words font-serif text-[clamp(40px,14.25vw,56px)] leading-[normal] tracking-[-0.02em] text-wine outline-none md:mt-6 md:text-[clamp(40px,10.07vw,84px)] lg:-ml-1 lg:mt-[17px] lg:text-[clamp(44px,5.09vw,88px)]"
            >
              Thank you, {values.preferredName.trim()}.
            </h1>
            <p className="mt-5 text-[18px] font-light leading-[1.5] text-ink md:mt-6 md:text-[clamp(18px,2.64vw,22px)] lg:mt-[13px] lg:max-w-[620px] lg:text-[clamp(18px,1.27vw,22px)]">
              Our concierge will be in touch within 48 hours.
            </p>

            <SubmittedDetails />

            <div className="mt-5 flex flex-col gap-8 md:mt-6 md:gap-12 lg:mt-auto lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-6 lg:pt-12">
              <p className="break-all text-[13px] font-light leading-[normal] text-taupe">
                A copy of your request is on its way to {values.email.trim()}
              </p>
              <Cta label="Back to forme" href={routes.home} className="self-end" />
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-1 flex-col">
            <h1
              ref={headingRef}
              tabIndex={-1}
              className="mt-11 font-serif text-[clamp(32px,10.18vw,40px)] leading-[normal] tracking-[-0.015em] text-wine outline-none md:mt-[60px] md:text-[clamp(34px,6.72vw,56px)] lg:mt-[clamp(40px,7.3svh,82px)] lg:text-[clamp(38px,3.24vw,56px)]"
            >
              {invitationSteps[step].title}
            </h1>
            <p className="mt-5 max-w-[560px] text-[15px] font-light leading-[1.65] text-taupe md:mt-6 lg:mt-[7px] lg:max-w-[620px]">
              {invitationSteps[step].intro}
            </p>

            <div
              className={
                step === 2
                  ? "mt-5 md:mt-6 lg:mt-[clamp(32px,4.7svh,53px)]"
                  : "mt-5 md:mt-6 lg:mt-[clamp(36px,6.5svh,73px)]"
              }
            >
              <StepBody values={values} set={set} />
            </div>

            {failed && (
              <p role="alert" className="mt-6 text-[13px] text-wine">
                We couldn’t send your request. Please try again.
              </p>
            )}

            <div className="mt-5 flex items-center justify-between pt-3 md:mt-6 md:pt-6 lg:mt-auto lg:pt-12">
              {step > 0 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="flex cursor-pointer items-center gap-2 text-[14px] leading-[normal] text-wine hover:underline lg:gap-2.5"
                >
                  <Image
                    src="/icons/invitation-chevron-left.svg"
                    alt=""
                    width={16}
                    height={16}
                  />
                  Back
                </button>
              ) : (
                <span />
              )}
              <PrimaryButton
                label={step === SUBMITTED - 1 ? "Submit request" : "Continue"}
                disabled={pending}
              />
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
