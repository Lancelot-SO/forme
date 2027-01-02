/** Data model, option lists and the (stubbed) submit call for the membership application. */

export const invitationSteps = [
  {
    key: "about",
    label: "About you",
    title: "About you.",
    intro: "A few details so our concierge knows who they are speaking with.",
  },
  {
    key: "practice",
    label: "Your practice",
    title: "Your practice.",
    intro:
      "Tell us where you are, so your first session starts in the right place.",
  },
  {
    key: "health",
    label: "Health questions",
    title: "Health questions.",
    intro:
      "Please answer Yes or No. Any Yes opens a box for details. A Yes doesn’t stop you joining; it helps your instructor keep you safe.",
  },
  {
    key: "emergency",
    label: "Emergency contact",
    title: "Emergency contact.",
    intro: "Someone we can call if you are taken ill or injured at Forme.",
  },
  {
    key: "declaration",
    label: "Declaration",
    title: "Declaration.",
    intro:
      "Please read each statement and tick to confirm. All boxes must be ticked before you can book.",
  },
  {
    key: "consent",
    label: "Privacy and consent",
    title: "Privacy and consent.",
    intro:
      "Your health information is private. Forme uses it only to keep you safe and to plan your sessions, in line with Ghana’s Data Protection Act, 2012 (Act 843).",
  },
] as const;

export type InvitationStep = (typeof invitationSteps)[number];
export type InvitationStepKey = InvitationStep["key"];

const numerals = ["i.", "ii.", "iii.", "iv.", "v.", "vi."];
/** Lower-case roman numeral for a step's position in the list being shown. */
export const stepNumeral = (index: number) => numerals[index];

/**
 * The steps a visitor walks through. Founding Circle members are invited
 * personally, so their link skips "Your practice".
 */
export function stepsFor(founding: boolean): readonly InvitationStep[] {
  return founding
    ? invitationSteps.filter((step) => step.key !== "practice")
    : invitationSteps;
}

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
  {
    key: "heart",
    label:
      "Has a doctor ever told you that you have a heart condition, or high or low blood pressure?",
  },
  {
    key: "chest",
    label:
      "Do you ever feel pain or tightness in your chest, at rest or when active?",
  },
  {
    key: "balance",
    label:
      "Do you ever lose your balance because of dizziness, or have you fainted in the last 12 months?",
  },
  {
    key: "condition",
    label:
      "Do you have a long-term medical condition (for example diabetes, asthma, epilepsy or a thyroid condition)?",
  },
  {
    key: "medication",
    label:
      "Are you taking any medication that could affect exercise, your heart rate or your balance?",
  },
  {
    key: "joints",
    label:
      "Do you have a bone, joint, muscle or back problem that could be made worse by exercise?",
  },
  {
    key: "surgery",
    label:
      "Have you had surgery, an injury or a hospital stay in the last 12 months?",
  },
  {
    key: "pregnancy",
    label: "Are you pregnant, or have you given birth in the last 12 months?",
  },
  {
    key: "heat",
    label:
      "Do you find heat difficult, or have you ever been unwell in a hot room?",
  },
  { key: "stairs", label: "Do you have any difficulty using stairs?" },
  {
    key: "advised",
    label:
      "Has a doctor ever advised you not to exercise, or to exercise only under supervision?",
  },
  {
    key: "other",
    label:
      "Is there anything else about your health you think your instructor should know?",
  },
] as const;

export type HealthKey = (typeof healthQuestions)[number]["key"];
export type HealthAnswer = { answer: "" | "no" | "yes"; details: string };

/** Statements the applicant ticks one by one; all are needed to continue. */
export const declarations = [
  {
    key: "stairs",
    title: "Stairs and the studio",
    body: "Forme’s rooms are on more than one floor. I can use stairs safely, or I have told Forme so that arrangements can be made for me.",
  },
  {
    key: "effort",
    title: "Physical effort",
    body: "I understand that exercise, including Pilates, reformer, yoga, hot yoga and breathwork, raises my heart rate and blood pressure and can be physically demanding. I take part because of its benefits, at my own pace.",
  },
  {
    key: "fit",
    title: "I feel safe to take part",
    body: "To the best of my knowledge I am fit to exercise, and I have answered the health questions honestly and completely.",
  },
  {
    key: "listening",
    title: "Listening to my body",
    body: "I will follow my instructor’s guidance, and I will stop and tell them straight away if I feel pain, dizziness, shortness of breath or discomfort.",
  },
  {
    key: "onTheDay",
    title: "On the day",
    body: "Before each session I will tell my instructor about any injury, pain, illness, tiredness or change in how I feel that day, even if it seems small.",
  },
  {
    key: "upToDate",
    title: "Keeping it up to date",
    body: "I will update this form whenever my health changes, including pregnancy, new medication, surgery or injury.",
  },
  {
    key: "hotYoga",
    title: "Hot yoga",
    body: "If I join hot yoga, I understand the room is heated, classes can last up to 85 minutes, and I will drink water, rest whenever I need to and leave the room if I feel unwell.",
  },
  {
    key: "takingPart",
    title: "Taking part",
    body: "I understand the normal risks of exercise and accept them. This does not limit Forme’s responsibility where the law does not allow it to be limited, including for Forme’s own negligence.",
  },
] as const;

export type DeclarationKey = (typeof declarations)[number]["key"];

export const consents = [
  {
    key: "holdHealth",
    label:
      "I consent to Forme holding and using my health information for these purposes.",
  },
  {
    key: "emergencyContact",
    label:
      "I consent to Forme contacting my emergency contact, and sharing relevant health information with emergency services, if I am taken ill or injured.",
  },
  {
    key: "truthful",
    label: "I confirm the information I have given is true and complete.",
  },
] as const;

export type ConsentKey = (typeof consents)[number]["key"];

const keyed = <K extends string, V>(items: readonly { key: K }[], value: () => V) =>
  Object.fromEntries(items.map((item) => [item.key, value()])) as Record<K, V>;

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
  // iii. Health questions (sensitive: held in component state only)
  health: Record<HealthKey, HealthAnswer>;
  doctor: string;
  // iv. Emergency contact
  emergencyName: string;
  emergencyRelationship: string;
  emergencyPhone: string;
  emergencyPhone2: string;
  // v. Declaration: every box starts empty
  declarations: Record<DeclarationKey, boolean>;
  // vi. Privacy and consent
  consents: Record<ConsentKey, boolean>;
  signature: string;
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
  health: keyed(healthQuestions, () => ({ answer: "" as const, details: "" })),
  doctor: "",
  emergencyName: "",
  emergencyRelationship: "",
  emergencyPhone: "",
  emergencyPhone2: "",
  declarations: keyed(declarations, () => false),
  consents: keyed(consents, () => false),
  signature: "",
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
