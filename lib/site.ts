// Single source of truth for the public site URL.
// Today: the live domain (.in). At the .ai cutover, set NEXT_PUBLIC_SITE_URL to the
// .ai address and add the domain-level 301 from .in to .ai. Nothing else needs editing.
const DEFAULT_SITE_URL = 'https://nexagpt.in';
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, '');
