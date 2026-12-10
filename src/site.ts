// ✏️ Edit this file to change what your website says.
// The one place the site address is written. astro.config.mjs, the worker and the page templates read it.
export const SITE_URL = "https://kaiyori.dev";

export const site = {
  name: "Cam Toan Do",
  headline: "Idea to MVP.\nEven better.",
  email: "official@camtoan.me",

  // The SaaS brand (idea stage, not built or launched). The site is published on kaiyori.dev.
  brand: {
    name: "Kaiyori",
    pronounce: "kai-YO-ri",
    description: "Kaiyori is a planned product-management tool that takes an idea to a working MVP and then improves it one version at a time. It is at the idea stage, with early access by email.",
    meaning: "Kai comes from kaizen (改善), the Japanese idea of continuous improvement. Yori (より) means “more than”. Together: keep making the product better, one step at a time.",
  },

  // Path to your PUBLIC PGP key in /public (e.g. "/pgp.asc") and its fingerprint. Leave empty to hide.
  pgp: { file: "/pgp.asc", fingerprint: "9083 9B9E C1CD 87EB C933  EB78 49A2 57EE 9CAE 466F" },

  links: [
    { label: "GitHub", url: "https://github.com/kamllistos" },
    { label: "Substack", url: "https://substack.com/@camtoando" },
  ],
};
