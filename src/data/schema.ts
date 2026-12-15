import { getImage } from "astro:assets";
import { members, type Member } from "@/data/members";
import { neura } from "@/data/neura";
import { site } from "@/data/site";

/**
 * Structured data (schema.org). Every node has an @id, so the home page and the
 * founders' pages describe the same company and the same people.
 */
const origin = import.meta.env.SITE;
const organizationId = `${origin}/#organization`;
const pageUrl = (member: Member) => `${origin}/${member.slug}`;
const personId = (member: Member) => `${pageUrl(member)}#person`;

const person = async (member: Member) => {
  const photo = await getImage({ src: member.photo, width: 800, format: "jpg" });
  return {
    "@type": "Person",
    "@id": personId(member),
    name: member.name,
    jobTitle: member.title,
    url: pageUrl(member),
    image: new URL(photo.src, origin).href,
    worksFor: { "@id": organizationId },
    sameAs: [member.link, ...(member.profiles ?? [])],
  };
};

const organization = {
  "@type": "Organization",
  "@id": organizationId,
  name: site.name,
  legalName: site.legalName,
  url: `${origin}/`,
  logo: `${origin}/logo_appton.png`,
  description: site.description,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  founder: members.map((member) => ({ "@id": personId(member) })),
  brand: { "@type": "Brand", name: neura.name, url: neura.link },
  sameAs: site.profiles,
};

const website = {
  "@type": "WebSite",
  "@id": `${origin}/#website`,
  name: site.name,
  alternateName: site.legalName,
  url: `${origin}/`,
  publisher: { "@id": organizationId },
};

const graph = async (...nodes: object[]) => ({
  "@context": "https://schema.org",
  "@graph": [...nodes, website, organization, ...(await Promise.all(members.map(person)))],
});

export const homeSchema = () => graph();

export const memberSchema = (member: Member) =>
  graph({
    "@type": "ProfilePage",
    "@id": pageUrl(member),
    url: pageUrl(member),
    name: `${member.name}, ${member.title} of ${site.name}`,
    isPartOf: { "@id": website["@id"] },
    mainEntity: { "@id": personId(member) },
  });
