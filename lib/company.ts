/**
 * Single source of truth for public trust figures.
 * Update these values here only — every component reads from this file so
 * the site never shows contradictory numbers.
 */
export const FOUNDED_YEAR = 2014;
export const PROJECTS_DELIVERED = 150;
export const HAPPY_CLIENTS = 120;
/**
 * Number of countries the company has delivered projects for.
 * Left unset (null) because no verified figure exists: the site previously
 * showed 32, 27 and 5 for "countries" in different places, all inherited from
 * template content. Set a number here only once the business has confirmed it;
 * the About section shows the stat automatically when this is not null.
 */
export const COUNTRIES_SERVED: number | null = null;

/** Reply-time commitment published on /contact ("A reply within 24 hours"). */
export const REPLY_TIME_HOURS = 24;

/** Full years in business, computed so it never goes stale. */
export const YEARS_EXPERIENCE = new Date().getFullYear() - FOUNDED_YEAR;

export const PROJECTS_LABEL = `${PROJECTS_DELIVERED}+`;
export const CLIENTS_LABEL = `${HAPPY_CLIENTS}+`;
export const YEARS_LABEL = `${YEARS_EXPERIENCE}+`;
