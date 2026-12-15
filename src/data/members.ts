import type { ImageMetadata } from "astro";
import ben from "@/assets/team/ben-kaltenbaek.png";
import julien from "@/assets/team/julien-grand-chavin.jpeg";

export type Member = {
  /** The address of the member's page, e.g. /ben-kaltenbaek. */
  slug: string;
  name: string;
  title: string;
  photo: ImageMetadata;
  link: string;
  /** Other profiles of the same person, for search engines only. */
  profiles?: string[];
};

export const members: Member[] = [
  {
    slug: "ben-kaltenbaek",
    name: "Ben Kaltenbaek",
    title: "Co-Founder & CEO",
    photo: ben,
    link: "https://www.linkedin.com/in/benktb/",
  },
  {
    slug: "julien-grand-chavin",
    name: "Julien Grand-Chavin",
    title: "Co-Founder & CTO",
    photo: julien,
    link: "https://www.linkedin.com/in/juliengrandchavin/",
    profiles: [
      "https://juliengrandchavin.dev",
      "https://github.com/jgrandchavin",
      "https://x.com/jgrandchavin",
    ],
  },
];
