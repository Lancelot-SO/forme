"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { CodeInputs } from "@/components/members/code-inputs";
import {
  Door,
  DoorButton,
  DoorHeading,
  DoorIntro,
  DoorNote,
} from "@/components/members/door";
import {
  greetingForHour,
  requestSignInCode,
  verifySignInCode,
} from "@/lib/members";
import type { CodeChannel, SignInRequest } from "@/lib/members";

type Stage = "door" | "verify" | "signedIn";
type Tab = "password" | "memberCode";

const tabs: { id: Tab; label: string }[] = [
  { id: "password", label: "Email or phone" },
  { id: "memberCode", label: "Member code" },
];

const RESEND_SECONDS = 42;

const fieldLabel = "eyebrow text-[10px] tracking-[0.26em] text-taupe";
const fieldInput =
  "w-full min-w-0 rounded-none bg-transparent font-light leading-[normal] text-ink outline-none placeholder:text-[#b5a898]";

const memberCodeChars = (text: string) =>
  text.toUpperCase().replace(/[^A-Z0-9]/g, "");
const digits = (text: string) => text.replace(/\D/g, "");

/**
 * Members sign-in: the door (two tabs), the six-digit check, then the greeting.
 *
 * PLACEHOLDER — not real authentication. The calls in @/lib/members resolve
 * without contacting anything, any well-formed code is accepted, and nothing
 * is stored, so the "signed in" screen is only a preview of the design.
 */
export function MembersFlow() {
  const [stage, setStage] = useState<Stage>("door");
  const [tab, setTab] = useState<Tab>("password");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [memberCode, setMemberCode] = useState(["", "", ""]);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [trustDevice, setTrustDevice] = useState(false);
  const [resendIn, setResendIn] = useState(RESEND_SECONDS);
  const [pending, setPending] = useState(false);
  const [rejected, setRejected] = useState(false);
  const [greeting, setGreeting] = useState("");

  const headingRef = useRef<HTMLHeadingElement>(null);
  const tabRefs = useRef<Record<Tab, HTMLButtonElement | null>>({
    password: null,
    memberCode: null,
  });
  const mounted = useRef(false);
  const id = useId();

  // Move focus to the heading when the screen changes.
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    headingRef.current?.focus();
  }, [stage]);

  // Resend countdown on the verify step.
  const counting = stage === "verify" && resendIn > 0;
  useEffect(() => {
    if (!counting) return;
    const timer = setInterval(
      () => setResendIn((seconds) => Math.max(0, seconds - 1)),
      1000,
    );
    return () => clearInterval(timer);
  }, [counting]);

  function signInRequest(): SignInRequest {
    return tab === "password"
      ? { method: "password", identifier: identifier.trim(), password }
      : { method: "memberCode", memberCode: memberCode.join("-") };
  }

  async function sendCode(channel: CodeChannel) {
    setPending(true);
    try {
      await requestSignInCode(signInRequest(), channel);
      setResendIn(RESEND_SECONDS);
    } finally {
      setPending(false);
    }
  }

  async function handleDoorSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await sendCode("sms");
    setStage("verify");
  }

  async function handleVerifySubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setRejected(false);
    try {
      // Placeholder check: any well-formed six-digit code passes.
      const { ok } = await verifySignInCode(otp.join(""), trustDevice);
      if (ok) {
        setGreeting(greetingForHour(new Date().getHours()));
        setStage("signedIn");
      } else {
        setRejected(true);
      }
    } finally {
      setPending(false);
    }
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const next: Tab = tab === "password" ? "memberCode" : "password";
    setTab(next);
    tabRefs.current[next]?.focus();
  }

  if (stage === "signedIn") {
    return (
      <main className="relative flex min-h-svh flex-col items-center justify-center overflow-clip bg-umber px-6 pb-[7.4svh] text-center md:pb-[8.7svh] lg:pb-[3svh]">
        <Image
          src="/images/hall.jpg"
          alt="The hall at Forme: reformers in wine plaster under rose cove light"
          fill
          sizes="100vw"
          className="pointer-events-none object-cover"
        />
        <div className="absolute inset-0 bg-umber/55" />
        {/* The design greets a named member. There is no signed-in member yet,
            so the second line is neutral until real accounts exist. */}
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="relative font-serif text-[clamp(36px,11.7vw,46px)] leading-[1.2] tracking-[-0.02em] text-ivory outline-none md:text-[clamp(40px,8.63vw,72px)] md:leading-[1.25] lg:text-[clamp(44px,5.09vw,88px)] lg:leading-[1.26]"
        >
          {greeting}
          <br />
          <em>welcome back.</em>
        </h1>
        {/* TODO: replace with the member's real next booking once the API
            exists. This is the sample line from the design, not real data. */}
        <p className="relative mt-6 max-w-[300px] text-[14px] font-light md:max-w-none md:text-[17px] lg:text-[clamp(16px,1.16vw,20px)] leading-[normal] text-sand">
          Your next session is Reformer with Elena, Thursday at 07:00.
        </p>
      </main>
    );
  }

  if (stage === "verify") {
    return (
      <Door>
        <form onSubmit={handleVerifySubmit} className="flex flex-col gap-4 md:gap-5">
          <DoorHeading ref={headingRef}>Check your phone.</DoorHeading>
          {/* The design shows a sample masked number here; no number is known
              (or messaged) until the backend exists. */}
          <DoorIntro>
            A six-digit code is on its way by SMS to your registered number.
          </DoorIntro>

          <CodeInputs
            legend="Six-digit code"
            value={otp}
            onChange={setOtp}
            segmentLength={1}
            sanitize={digits}
            pattern="[0-9]"
            title="One digit"
            segmentLabel={(index) => `Digit ${index + 1} of 6`}
            inputMode="numeric"
            autoComplete="one-time-code"
            className="grid grid-cols-6 gap-[5px] md:gap-2"
            inputClassName="py-3 text-[clamp(20px,6.1vw,24px)] md:py-4 md:text-[30px]"
          />

          <div className="flex items-start justify-between text-[12px] leading-[normal]">
            {resendIn > 0 ? (
              <p className="font-light text-taupe">
                Resend in 0:{String(resendIn).padStart(2, "0")}
              </p>
            ) : (
              <button
                type="button"
                disabled={pending}
                onClick={() => sendCode("sms")}
                className="cursor-pointer text-wine hover:underline"
              >
                Resend
              </button>
            )}
            <button
              type="button"
              disabled={pending}
              onClick={() => sendCode("whatsapp")}
              className="cursor-pointer text-wine hover:underline"
            >
              Send by WhatsApp
            </button>
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 self-start text-[13px] leading-[normal] text-wine">
            <span
              className={`relative size-4 shrink-0 border has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-wine ${
                trustDevice ? "border-wine bg-wine" : "border-taupe bg-white"
              }`}
            >
              <input
                type="checkbox"
                name="trustDevice"
                checked={trustDevice}
                onChange={(event) => setTrustDevice(event.target.checked)}
                className="absolute inset-0 size-full cursor-pointer opacity-0"
              />
              {trustDevice && (
                <Image
                  src="/icons/members-check.svg"
                  alt=""
                  width={12}
                  height={12}
                  className="pointer-events-none absolute left-px top-px"
                />
              )}
            </span>
            Trust this device for 30 days
          </label>

          {rejected && (
            <p role="alert" className="text-[13px] text-wine">
              That code doesn’t look right. Please check it and try again.
            </p>
          )}

          <DoorButton label="Open the door" disabled={pending} />
          <DoorNote>
            On your phone, Face ID can replace this step next time.
          </DoorNote>
        </form>
      </Door>
    );
  }

  const panelId = `${id}-panel`;

  const tabList = (
    <div role="tablist" aria-label="Sign-in method" className="flex">
      {tabs.map((item) => {
        const selected = item.id === tab;
        return (
          <button
            key={item.id}
            ref={(element) => {
              tabRefs.current[item.id] = element;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${item.id}`}
            aria-selected={selected}
            aria-controls={panelId}
            tabIndex={selected ? 0 : -1}
            onClick={() => setTab(item.id)}
            onKeyDown={handleTabKeyDown}
            className={`flex-1 cursor-pointer pb-2.5 text-center text-[13px] leading-[normal] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine ${
              selected
                ? "border-b-2 border-wine font-medium text-wine"
                : "mb-px border-b border-line text-taupe hover:text-wine"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );

  return (
    <Door>
      <form onSubmit={handleDoorSubmit} className="flex flex-col gap-4 md:gap-5">
        <DoorHeading ref={headingRef}>
          {tab === "password" ? "Welcome back." : "Your member code."}
        </DoorHeading>
        {tab === "memberCode" && (
          <DoorIntro>
            From your welcome letter. It works once, on this device.
          </DoorIntro>
        )}

        {tabList}

        <div
          role="tabpanel"
          id={panelId}
          aria-labelledby={`${id}-tab-${tab}`}
          className="flex flex-col gap-4 md:gap-5"
        >
          {tab === "password" ? (
            <>
              <div className="flex flex-col gap-2">
                <label htmlFor={`${id}-identifier`} className={fieldLabel}>
                  Email or phone
                </label>
                <input
                  id={`${id}-identifier`}
                  name="identifier"
                  type="text"
                  autoComplete="username"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  placeholder="you@domain.com"
                  value={identifier}
                  onChange={(event) => setIdentifier(event.target.value)}
                  className={`${fieldInput} border-b border-wine pb-2.5 text-[16px] focus-visible:shadow-[0_1px_0_0_var(--color-wine)]`}
                />
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-start justify-between">
                  <label htmlFor={`${id}-password`} className={fieldLabel}>
                    Password
                  </label>
                  {/* TODO: password reset needs the backend; inert for now. */}
                  <button
                    type="button"
                    aria-disabled="true"
                    className="cursor-default text-[12px] leading-[normal] text-wine"
                  >
                    Forgot?
                  </button>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-wine pb-2.5 focus-within:shadow-[0_1px_0_0_var(--color-wine)]">
                  <input
                    id={`${id}-password`}
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    placeholder="••••••••••"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className={`${fieldInput} h-[23px] ${
                      showPassword || password === ""
                        ? "text-[16px]"
                        : "text-[18px] tracking-[0.2em]"
                    } placeholder:text-[18px] placeholder:tracking-[0.2em]`}
                  />
                  <button
                    type="button"
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((shown) => !shown)}
                    className="shrink-0 cursor-pointer text-[12px] leading-[normal] text-taupe hover:text-wine"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <CodeInputs
              legend="Member code"
              value={memberCode}
              onChange={setMemberCode}
              segmentLength={4}
              sanitize={memberCodeChars}
              pattern="[A-Za-z0-9]{4}"
              title="Four letters or numbers"
              segmentLabel={(index) => `Member code, part ${index + 1} of 3`}
              placeholders={["····", "····", "····"]}
              separator={
                <span
                  aria-hidden
                  className="text-[18px] font-light leading-[normal] text-taupe"
                >
                  –
                </span>
              }
              className="flex items-center gap-1.5 md:gap-2.5"
              inputClassName="w-0 flex-1 py-3 text-[clamp(16px,5.09vw,20px)] tracking-[0.08em] md:py-3.5 md:text-[24px]"
            />
          )}
        </div>

        <DoorButton
          label={tab === "password" ? "Sign in" : "Continue"}
          disabled={pending}
        />
        <DoorNote>
          {tab === "password"
            ? "Protected by two-step verification."
            : "Unused codes expire after 14 days. Lost yours? Your concierge can issue a new one."}
        </DoorNote>
      </form>
    </Door>
  );
}
