/** Routes and shared site data. Keep link targets here so pages stay in sync. */
export const routes = {
  home: "/",
  club: "/club",
  spaces: "/spaces",
  faculty: "/faculty",
  corporate: "/corporate",
  invitation: "/invitation",
  members: "/members",
  privacy: "/privacy",
} as const;

export const mainNav = [
  { label: "The club", href: routes.club },
  { label: "The spaces", href: routes.spaces },
  { label: "Faculty", href: routes.faculty },
  { label: "Corporate", href: routes.corporate },
] as const;

export const conciergeEmail = "concierge@formewellnessstudio.com.gh";
