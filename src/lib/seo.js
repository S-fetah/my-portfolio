/* Shared by the client and scripts/postbuild.mjs, so keep it free of
   Vite-only imports and use file extensions. */
import { FLAGSHIP_PROJECTS, PROFILE, SITE, SOCIALS } from "../data/content.js";

export const SITE_URL = SITE.url;

const absoluteUrl = (path) => `${SITE_URL}${path}`;

const person = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: PROFILE.name,
  givenName: PROFILE.firstName,
  familyName: PROFILE.lastName,
  jobTitle: PROFILE.title,
  url: `${SITE_URL}/`,
  image: absoluteUrl(SITE.ogImage),
  description: SITE.description,
  email: `mailto:${PROFILE.email}`,
  telephone: PROFILE.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Médéa",
    addressCountry: "DZ",
  },
  knowsLanguage: ["Arabic", "French", "English"],
  knowsAbout: ["Node.js", "TypeScript", "NestJS", "PostgreSQL", "Redis", "React", "Next.js", "React Native"],
  worksFor: { "@type": "Organization", name: "Fennec Booking" },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Yahia Farès University of Médéa",
  },
  sameAs: [SOCIALS.linkedin, SOCIALS.github, SOCIALS.twitter],
};

const homeMeta = {
  title: SITE.title,
  description: SITE.description,
  canonical: `${SITE_URL}/`,
  image: absoluteUrl(SITE.ogImage),
  imageAlt: `${PROFILE.name}, ${PROFILE.roleLine.toLowerCase()}`,
  type: "website",
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      person,
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: `${SITE_URL}/`,
        name: SITE.title,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: `${PROFILE.name}, portfolio`,
        description: SITE.description,
        publisher: { "@id": `${SITE_URL}/#person` },
        inLanguage: "en",
      },
    ],
  },
};

export function getMetaForPath(pathname = "/") {
  const project = FLAGSHIP_PROJECTS.find((item) => item.route === pathname);
  if (!project) return homeMeta;

  const url = absoluteUrl(project.route);
  return {
    title: `${project.metaTitle} | ${PROFILE.name}`,
    description: project.metaDescription,
    canonical: url,
    image: absoluteUrl(project.ogImage),
    imageAlt: `${project.title}, case study by ${PROFILE.name}`,
    type: "article",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        person,
        {
          "@type": "CreativeWork",
          "@id": `${url}#case-study`,
          name: project.title,
          headline: project.headline,
          description: project.metaDescription,
          url,
          image: absoluteUrl(project.ogImage),
          author: { "@id": `${SITE_URL}/#person` },
          keywords: project.stack.join(", "),
          inLanguage: "en",
        },
      ],
    },
  };
}
