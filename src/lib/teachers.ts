/**
 * The two kinds of teacher at Forme. No names, photos or cities are published
 * until the faculty is announced; residency dates live in the members' area.
 */
export const teacherKinds = [
  {
    label: "In residence",
    title: "World-class instructors, for a season.",
    body: "Visiting instructors join us through the year. Who is coming, and when, is shared with members first.",
    short: "Visiting instructors join us through the year.",
  },
  {
    label: "From Accra",
    title: "Accra’s very own exceptional trainers.",
    body: "Teachers based here all year, who get to know every member and how they like to train.",
    short: "Here all year, and they get to know every member.",
  },
] as const;

export const teachersLine =
  "World-class instructors in residence, alongside Accra’s very own exceptional trainers.";
