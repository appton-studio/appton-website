import type { ImageMetadata } from "astro";
import capture from "@/assets/neura/screens/capture.webp";
import journal from "@/assets/neura/screens/journal.webp";
import profile from "@/assets/neura/screens/profile.webp";
import reading from "@/assets/neura/screens/reading.webp";

type Feature = {
  title: string;
  description: string;
  screen: ImageMetadata;
  alt: string;
};

/**
 * The wording of Neura's store listing, from the `neura` repo:
 * app/ios/fastlane/metadata/en-US/ and app/store/captions.json.
 */
export const neura = {
  name: "Neura",
  descriptor: "Dream Journal & Meaning",
  headline: "Your dreams, finally understood.",
  description:
    "Neura is a dream journal you talk to each morning: it reads every dream through psychology and neuroscience and learns your patterns over time.",
  link: "https://neuradecode.com",
  /** Opens the visitor's own store on a phone, and a page with both stores on a computer. */
  storeLink: "https://get.neuradecode.com",
  featuresTitle: "Tell it, get an interpretation.",
  features: [
    {
      title: "Tell it before it fades",
      description:
        "Open Neura and tell your dream out loud. Neura writes it down, then gives it a title, a short summary and its themes.",
      screen: capture,
      alt: "Telling a dream out loud: a smiling cloud listens while the words appear on screen.",
    },
    {
      title: "A reading in three parts",
      description:
        "A symbolic reading, what science says about dreams like yours, and something to try. Your first reading is complete and free, then Neura Plus opens every part.",
      screen: reading,
      alt: "A dream reading in three parts: a symbolic reading, what science says and something to try.",
    },
    {
      title: "Every dream in one journal",
      description: "Find any dream again by searching for a word or filtering by theme.",
      screen: journal,
      alt: "The dream journal: 37 dreams, a search field, theme filters and the latest dream with its themes.",
    },
    {
      title: "See what keeps coming back",
      description:
        "How you have felt lately, your dreams month by month and the themes that return.",
      screen: profile,
      alt: "The Me tab: how you feel lately, your dreams per month and the themes that come back most.",
    },
  ] satisfies Feature[],
};
