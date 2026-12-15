/* =====================================================================
   Site settings: the only things to change at launch
   ===================================================================== */

/** The live web address (no trailing slash). Used for canonical URLs,
    the sitemap, social previews and structured data. */
export const SITE_URL = 'https://555holidays.com';

/** false = preview mode: every page says "noindex" and robots.txt blocks
    crawlers, so Google ignores the test site.
    Set to true on launch day, once the real domain is connected. */
export const LAUNCHED = false;

/** Optional form service endpoint (e.g. Formspree "https://formspree.io/f/xxxx").
    When set, enquiries are delivered straight to your inbox; when empty,
    the forms open WhatsApp or the visitor's email app as before. */
export const FORM_ENDPOINT = '';

/** Sections hidden until the real details are ready (see HIDDEN.md).
    Flip a switch to true to bring that section back everywhere.
    guides:  homepage chapter "Your companions", About > Our guides,
             the /guides/... pages and the footer link "Our guides".
    reviews: homepage chapter "In their words" and the Google rating
             badge in the homepage hero.
    legal:   footer links to Terms & Conditions and Privacy Policy. */
export const SHOW = { guides: false, reviews: false, legal: false };
