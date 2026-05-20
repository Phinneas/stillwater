// ─── Site Identity ────────────────────────────────────────────────────────────
// Replace these with your own brand details.
export const SITE_TITLE = "Stillwater";
export const SITE_DESCRIPTION =
  "Practical guides for meditation, breathwork, and journaling — built for busy minds, not monks on a mountaintop.";
export const SITE_TAGLINE = "Practical mindfulness for real life.";

// ─── Navigation ───────────────────────────────────────────────────────────────
export const HeaderLinks = [
  {
    title: "Guides",
    children: [
      { href: "/page/1/", title: "All Guides" },
      { href: "/tags/", title: "By Topic" },
    ],
  },
  {
    title: "About",
    children: [
      { href: "/about/", title: "About" },
    ],
  },
];

// ─── Footer ───────────────────────────────────────────────────────────────────
export const FooterLinks = [
  { href: "/page/1/", title: "Guides" },
  { href: "/tags/", title: "Topics" },
  { href: "/about/", title: "About" },
];

// ─── Hero section ─────────────────────────────────────────────────────────────
export const HERO_HEADLINE = "Stillness isn't a destination. It's a practice you return to.";
export const HERO_SUBTITLE =
  "Practical guides for meditation, breathwork, and journaling that are built for busy minds, not monks on a mountaintop. No apps required.";
export const HERO_TRUST = "Written by practitioners, not algorithms.";

// ─── Pillars ──────────────────────────────────────────────────────────────────
// Three main content pillars shown in the bento grid below the hero.
export const PILLARS = [
  {
    icon: "🧘",
    title: "Meditation",
    description:
      "Beginner to intermediate techniques for daily life. Five-minute practices that fit into real schedules, not hour-long retreats.",
    href: "/tags/meditation/1/",
  },
  {
    icon: "🌬️",
    title: "Breathwork",
    description:
      "Nervous system regulation through breath. Simple techniques you can do at your desk, in your car, or before sleep.",
    href: "/tags/breathwork/1/",
  },
  {
    icon: "✍️",
    title: "Journaling",
    description:
      "Prompts that untangle busy thoughts. Brain dump techniques, morning pages, and reflective writing for clarity.",
    href: "/tags/journaling/1/",
  },
];

// ─── Featured practice ────────────────────────────────────────────────────────
// The highlighted article in the "This Week's Focus" card.
export const FEATURED = {
  badge: "This Week's Focus",
  title: "Box Breathing for Decision Fatigue",
  description:
    "When your mind feels like a browser with 47 tabs open, this 4-minute reset creates enough space to choose your next move with clarity.",
  readTime: "4 min read",
  href: "/box-breathing-for-decision-fatigue/",
};

// ─── Newsletter ───────────────────────────────────────────────────────────────
export const NEWSLETTER = {
  label: "Weekly practice",
  heading: "One technique, every Monday",
  body: "Join readers getting one practical meditation, breathwork, or journaling technique each Monday. Short enough to read on a coffee break.",
  testimonial: '"The Monday prompt is the only email I actually open."',
  testimonialAuthor: "— Sarah, Denver",
  note: "No spam. Unsubscribe anytime. One click.",
};
