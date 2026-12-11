// Site-wide settings. Copy that differs by language lives in src/i18n/index.ts.
export const SITE = {
  name: 'Cajón de garabatos',
  author: 'Gabrielle van Welie',
  newsletterUrl: 'https://cajondegarabatos.substack.com',
  subscribeUrl: 'https://cajondegarabatos.substack.com/subscribe',
  feedUrl: 'https://cajondegarabatos.substack.com/feed',
  // Tally form IDs for the class-interest form on the Talleres page: the code
  // at the end of the share link (https://tally.so/r/EqPl7o → 'EqPl7o').
  // A language set to null shows a "subscribe to the newsletter" button instead.
  interestForm: { es: 'EqPl7o', en: 'q5bG12' } as Record<'es' | 'en', string | null>,
  // Cloudflare Web Analytics site token (cookie-free visitor counts, no
  // consent banner needed). Shown in the snippet Cloudflare gives you.
  // The two reading-list pages in public/ carry their own copy of the snippet.
  analyticsToken: '6aaa232423664834a0a5840897ebfbdf' as string | null,
} as const;

/** True on the GitHub Pages preview (served under a sub-path), false on cajondegarabatos.com. */
export const IS_PREVIEW = import.meta.env.BASE_URL.replace(/\/$/, '') !== '';
