/** Data model, option lists and the (stubbed) submit call for the membership application. */

export const invitationSteps = [
  {
    numeral: "i.",
    label: "About you",
    title: "About you.",
    intro: "A few details so our concierge knows who they are speaking with.",
  },
  {
    numeral: "ii.",
    label: "Your practice",
    title: "Your practice.",
    intro:
      "Tell us where you are, so your first session starts in the right place.",
  },
  {
    numeral: "iii.",
    label: "Health & considerations",
    title: "Health & considerations.",
    intro:
      "So every session is safe for you. Answer only what you are comfortable sharing.",
  },
  {
    numeral: "iv.",
    label: "Membership",
    title: "Membership.",
    intro:
      "Choose the way you’d like to belong. Terms are shared in person on your tour.",
  },
] as const;

// The design only shows the closed "Choose one" state for the two selects.
// These lists are provisional until the real options are confirmed.
export const nationalityOptions = [
  "Ghanaian",
  "Nigerian",
  "Ivorian",
  "South African",
  "Kenyan",
  "British",
  "American",
  "Canadian",
  "French",
  "German",
  "Lebanese",
  "Indian",
  "Chinese",
  "Other",
] as const;

export const heardFromOptions = [
  "A member",
  "A friend or family",
  "My organisation",
  "Instagram",
  "Press",
  "An event",
  "Other",
] as const;

export const experienceOptions = [
  { value: "new", title: "New to this", body: "Never tried reformer or yoga" },
  {
    value: "some",
    title: "Some experience",
    body: "A few classes, here and there",
  },
  {
    value: "regular",
    title: "Practise regularly",
    body: "Two or more times a week",
  },
  { value: "teach", title: "Teach or train", body: "Instructor or athlete" },
] as const;

export const disciplineOptions = [
  "Reformer Pilates",
  "Yoga",
  "Mobility & recovery",
  "Breathwork",
  "The Wellness Suite",
] as const;

export const timeOptions = [
  "Early morning",
  "Midday",
  "Evening",
  "Weekends",
] as const;

export const healthQuestions = [
  { key: "injuries", label: "Injuries or pain we should know about" },
  { key: "conditions", label: "Ongoing conditions" },
  {
    key: "pregnancy",
    label: "Pregnant, or given birth in the last six months",
  },
  { key: "surgery", label: "Surgery in the last twelve months" },
  { key: "medication", label: "Medication that affects exercise" },
  {
    key: "allergies",
    label: "Food allergies (for juices and the welcome cleanse)",
  },
] as const;

export type HealthKey = (typeof healthQuestions)[number]["key"];
export type HealthAnswer = { answer: "" | "no" | "yes"; details: string };

export const membershipOptions = [
  {
    value: "individual",
    title: "Individual",
    body: "For one member. Classes, the suite, the lounge and concierge.",
  },
  {
    value: "pair",
    title: "Pair",
    body: "Two members at one address, booked together or apart.",
  },
  {
    value: "corporate",
    title: "Corporate seat",
    body: "Held by your organisation. Usage totals only, never your sessions.",
  },
] as const;

export type InvitationValues = {
  // i. About you
  fullName: string;
  preferredName: string;
  email: string;
  mobile: string;
  nationality: string;
  organisation: string;
  heardFrom: string;
  referralCode: string;
  // ii. Your practice
  experience: string;
  disciplines: string[];
  times: string[];
  goals: string;
  // iii. Health & considerations (sensitive: held in component state only)
  health: Record<HealthKey, HealthAnswer>;
  // iv. Membership
  membership: string;
  agreeTerms: boolean;
  consentHealth: boolean;
  newsletter: boolean;
  discreet: boolean;
};

export const initialInvitationValues: InvitationValues = {
  fullName: "",
  preferredName: "",
  email: "",
  mobile: "",
  nationality: "",
  organisation: "",
  heardFrom: "",
  referralCode: "",
  experience: "",
  disciplines: [],
  times: [],
  goals: "",
  health: {
    injuries: { answer: "", details: "" },
    conditions: { answer: "", details: "" },
    pregnancy: { answer: "", details: "" },
    surgery: { answer: "", details: "" },
    medication: { answer: "", details: "" },
    allergies: { answer: "", details: "" },
  },
  membership: "",
  agreeTerms: false,
  consentHealth: false,
  newsletter: false,
  discreet: false,
};

/**
 * Submits a membership application.
 *
 * There is no backend yet: this resolves without sending or storing anything.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function submitApplication(values: InvitationValues): Promise<void> {
  // TODO: POST to the API once the backend exists
}
