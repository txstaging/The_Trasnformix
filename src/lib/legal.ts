/* The privacy policy and account deletion pages, shared by both languages,
   the footer links and the /api/account-deletion route. The App Store and
   Google Play listings link to PRIVACY_HREF and DELETION_HREF, so keep these
   URLs stable. */

export const PRIVACY_HREF = "/privacy-policy";

export const DELETION_HREF = "/account-deletion";

/** The inbox that answers privacy and deletion requests. */
export const PRIVACY_EMAIL = "Info@thetransformix.com";

export const PRIVACY_PHONE = "+966567623953";

/** Bump this, and the dates written on both pages, whenever the policy changes. */
export const LEGAL_UPDATED = { ar: "9 ديسمبر 2026", en: "9 December 2026" } as const;

/** The apps Transformix publishes on the App Store and Google Play, as named
    on their store listings. The deletion form offers these first. */
export const APPS = ["TX EVENTS", "TX HUB", "TRAMS", "SPORT PLANET"] as const;

/** What a deletion request can be about: an app, the website, or not sure. */
export const DELETION_SERVICES = [...APPS, "website", "other"] as const;

export type DeletionService = (typeof DELETION_SERVICES)[number];

/** Delete the whole account, or only some of its data. */
export const DELETION_SCOPES = ["account", "data"] as const;

export type DeletionScope = (typeof DELETION_SCOPES)[number];
