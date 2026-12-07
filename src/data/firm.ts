/**
 * Every fact about the firm, in one place.
 *
 * Nothing in this file may be invented. Each entry is either supplied by the
 * founder directly or verified against a source, and the source is noted where
 * it is not obvious. Anything still unknown is `null` and renders as a visible
 * [[חסר]] marker rather than being quietly omitted or guessed.
 *
 * The Bar's advertising rules are a CLOSED list — only what is enumerated there
 * may be published. Every field below was checked against it:
 *
 *   permitted: name, being a lawyer, academic degrees, address and all contact
 *   details, areas of practice, office hours, languages, date of admission,
 *   PREVIOUS LEGAL POSITIONS, teaching roles, articles written.
 *
 *   forbidden, and therefore absent by design: any reference to fees, any
 *   comparison to other lawyers, promised outcomes, success rates, and the word
 *   "מומחה" (there is no formal specialisation certification in Israel to
 *   justify it — the rules' own term is "תחומי עיסוק").
 */

export const FIRM = {
  name: 'עו״ד יהונתן שמם',
  /** The trade name. Not a separate legal entity — see `operator`. */
  legalName: 'משרד עו״ד יהונתן שמם',
  // Broadened 27 Jul 2026: the practice covers private clients as well, and
  // a commercial-and-technology line excluded most of the catalogue.
  tagline: 'משרד עורכי דין לעסקים ולאנשים פרטיים',

  /**
   * The registered person behind the trade name.
   *
   * Amendment 13 requires the controller to be identified with real
   * particulars, and "משרד עו״ד יהונתן שמם" is a trade name rather than a
   * registered entity. The migrated legal document names only the trade name,
   * which is thinner than the obligation expects.
   *
   * Same registration as the technology consultancy — one עוסק מורשה operating
   * under two trade names. That fact is what raises the additional-occupation
   * question recorded in PROJECT.md.
   */
  operator: {
    person: 'יהונתן שמם',
    registration: 'עוסק מורשה מס׳ 302910187',
    tradeName: 'משרד עו״ד יהונתן שמם',
  },

  phone: {
    // Business line, supplied 28 Jul 2026. Replaces 054-244-8885.
    display: '055-955-9680',
    tel: '+972559559680',
    // wa.me wants the number without + or separators
    whatsapp: '972559559680',
  },

  /**
   * Live since 28 Jul 2026. Verified by an SMTP probe against the MX
   * (`RCPT TO` answered 250) and by a real message delivered end to end.
   *
   * yonatan@shamam.net was removed on 28 Jul 2026 — it is a personal address
   * and does not belong on a firm site.
   *
   * Receive-only. Cloudflare Email Routing accepts mail for this address and
   * forwards it; nothing can be sent *from* it. Replies leave from the
   * destination mailbox under its own address, which is why the privacy policy
   * names Google as the processor that stores enquiries.
   *
   * `emailPending` blocks the pre-launch check. Publishing an address that
   * bounces is worse than publishing none, and this one also appears in the
   * privacy policy as the route for the statutory access and correction rights,
   * and in the accessibility declaration as the coordinator's contact — both of
   * which the regulations require to actually work. Set it back to true if the
   * routing is ever torn down.
   */
  email: 'office@yonatanshamam.com',
  emailPending: false,
  calendar: 'https://calendar.app.google/LU3N8tPLz71vscQ68',
  linkedin: 'https://www.linkedin.com/in/yonatan-shamam-5b1892192/',

  /**
   * The partnership firm, live since late 2026 at its own domain.
   *
   * BOTH SITES STAY, and this one does NOT redirect to it. Decided 6 Dec 2026:
   * yonatanshamam.com produces leads, and that outweighs consolidating rankings.
   * Do not add 301s and do NOT add a cross-domain canonical - a canonical would
   * tell Google to drop these pages from results, which is precisely the channel
   * the decision protects.
   *
   * 32 of this site's 34 URLs share a slug with that site, so the two compete
   * for the same queries. That cost is accepted knowingly. The one rule going
   * forward: NEW content here goes where that site does not already sit.
   *
   * sameAs is the honest way to declare the relationship. Unlike a link between
   * two sites under the same ownership, which Google discounts, it states the
   * entity connection without either page suppressing the other.
   */
  firmSite: 'https://www.shamamshiloh.co.il/',
  firmName: 'שמם שילה ושות׳, משרד עורכי דין',

  /**
   * Every public profile and venture, in one place, for /me/ and for the
   * Person schema's sameAs. ONE source: the footer's Advocato URL and this
   * list must not drift apart.
   *
   * `kind: 'legal'` marks what belongs to the practice. SoftWiz is marked
   * 'other' because the Bar's rules bar advertising another business on a
   * lawyer's site; it is listed factually, without promotional framing, which
   * is the same line the about page already holds.
   */
  profiles: [
    {
      kind: 'legal' as const,
      name: 'שמם שילה ושות׳',
      url: 'https://www.shamamshiloh.co.il/',
      blurb: 'משרד עורכי הדין שבו אני שותף, לעסקים ולאנשים פרטיים.',
    },
    {
      kind: 'legal' as const,
      name: 'עו״ד יהונתן שמם',
      url: 'https://yonatanshamam.com/',
      blurb: 'תחומי העיסוק, המאמרים והמדריכים שכתבתי.',
    },
    {
      kind: 'other' as const,
      name: 'SoftWiz',
      url: 'https://www.softwiz.io/',
      blurb: 'CRM, אוטומציות ואינטגרציות לעסקים.',
    },
    {
      kind: 'profile' as const,
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/yonatan-shamam-5b1892192/',
      blurb: 'פרופיל מקצועי.',
    },
    {
      kind: 'profile' as const,
      name: 'Advocato',
      url: 'https://advocato.co.il/lawyer/%D7%A2%D7%95%D7%A8%D7%9A-%D7%93%D7%99%D7%9F-%D7%99%D7%94%D7%95%D7%A0%D7%AA%D7%9F-%D7%A9%D7%9E%D7%9D-2/',
      blurb: 'הפרופיל שלי באינדקס עורכי הדין.',
    },
  ],

  address: {
    building: 'מגדלי אלון',
    street: 'יגאל אלון 94',
    city: 'תל אביב',
    country: 'IL',
    // Supersedes the "מגדלי הארבעה" on the live WordPress site, which is stale:
    // the move to Alon Towers is documented on the founder's own LinkedIn.
    full: 'מגדלי אלון, יגאל אלון 94, תל אביב',
  },

  hours: {
    // Sunday-Thursday, the Israeli working week.
    days: 'ראשון–חמישי',
    open: '09:00',
    close: '19:00',
    // schema.org openingHours, which wants English day codes and 24h times
    schema: ['Su', 'Mo', 'Tu', 'We', 'Th'].map((d) => `${d} 09:00-19:00`),
  },

  /** Explicitly permitted to publish. Supplied by the founder. */
  admittedYear: 2019,

  /** Explicitly permitted. */
  languages: ['עברית', 'אנגלית'],

  /**
   * Explicitly permitted: "תפקידים משפטיים קודמים".
   * Source: the founder's LinkedIn profile, supplied by him.
   */
  // Typed explicitly: without it, `as const` narrows each entry separately and
  // the optional `areas` is not on the union, so reading it fails to compile.
  previousRoles: [
    { role: 'עורך דין', org: 'גולדפרב זליגמן', from: 2019, to: 2022 },
    { role: 'מתמחה', org: 'משרד ש. הררי', from: 2018, to: 2019, areas: 'נדל״ן ודיני חברות' },
  ] as { role: string; org: string; from: number; to: number; areas?: string }[],

  /**
   * Academic degrees are explicitly permitted to publish and are a real
   * E-E-A-T signal. Supplied by the founder: Ono Academic College, 2018.
   *
   * The degree is stated as LL.B because an LL.B is a statutory precondition
   * for admission to the Israeli Bar, and he was admitted in 2019 — so this is
   * an entailment rather than a guess. If he in fact holds a different or
   * additional degree, correct it here.
   */
  education: [
    { degree: 'תואר ראשון במשפטים (LL.B)', institution: 'הקריה האקדמית אונו', year: 2018 },
  ],

  /** Regulation 35(ה) requires a named accessibility coordinator. */
  accessibilityCoordinator: {
    name: 'עו״ד יהונתן שמם',
    responseTime: 'עד 5 ימי עסקים',
  },

  /**
   * Physical accessibility of the office. Regulation 35 requires this in the
   * declaration, and it must describe the premises as they actually are —
   * a declaration that overstates is worse than one that admits a gap.
   *
   * All six confirmed by the founder on 27 Jul 2026. `null` is still a valid
   * value here and renders as a visible gap rather than an assumption — if the
   * premises change, set the field back to null rather than guessing.
   *
   * Worth re-confirming before launch: "no parking" is recorded as the office
   * having none. If the building itself has accessible parking, that is a
   * different statement and belongs in the declaration.
   */
  physicalAccess: {
    parking: false,
    approach: true,
    toilets: true,
    meetingRooms: true,
    entrance: true as boolean | null,
    lift: true as boolean | null,
  },
} as const;

/** Build a wa.me link with the message pre-filled for a specific service. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${FIRM.phone.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
