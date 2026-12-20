/**
 * Centralised RTK Query cache tag constants.
 * Mirrors the school-web-app's src/Utils/constants.js `tags` object.
 * Every providesTags / invalidatesTags reference goes through this map.
 */
export const tags = {
  // Organisations
  ORGANISATION: "Organisation",
  ORGANISATION_OVERVIEW: "OrganisationOverview",

  // Payment windows
  PAYMENT_WINDOW: "PaymentWindow",

  // Portfolio (academics)
  PORTFOLIO: "Portfolio",

  // Plans
  PLAN: "Plan",

  // Session control (academics)
  SESSION_CONTROL: "SessionControl",

  // Auth / profile
  ME: "Me",
} as const;

export type TagType = (typeof tags)[keyof typeof tags];
