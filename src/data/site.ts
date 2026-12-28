export const site = {
  name: "Appton",
  legalName: "Appton LLC",
  title: "Appton - Apps That Make Life Simpler, Smarter, and More Playful",
  tagline: "We create apps that make life simpler, smarter, and more playful",
  /** Shown under the title in search results. Google cuts it at about 155 characters. */
  description:
    "Appton is the app studio of Ben Kaltenbaek and Julien Grand-Chavin, makers of Neura. We create apps that make life simpler, smarter, and more playful.",
  email: "contact@appton.io",
  /** Appton's own pages elsewhere, so search engines don't mix it up with other Apptons. */
  profiles: [
    "https://apps.apple.com/us/developer/appton-llc/id1831958822",
    "https://play.google.com/store/apps/developer?id=Appton",
    "https://github.com/appton-studio",
  ],
  address: {
    street: "701 Tillery Street Unit 12 Suite 3028",
    city: "Austin",
    region: "TX",
    postalCode: "78702",
    country: "US",
  },
  /** Our own Umami. It only counts visits on the listed domain, so not on localhost. */
  umami: {
    script: "https://stats.appton.io/script.js",
    websiteId: "ea4bb19d-b473-4c1a-b232-46a70405fc33",
    domain: "appton.io",
  },
};
