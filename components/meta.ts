import type { Metadata, Viewport } from "next";
import { DICT, SITE, type Locale } from "./content";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0d0e" },
  ],
};

export function meta(locale: Locale): Metadata {
  const t = DICT[locale];
  const url = locale === "en" ? `${SITE}/` : `${SITE}/ru/`;
  const og = `${SITE}/${locale === "en" ? "og.png" : "og-ru.png"}`;
  return {
    metadataBase: new URL(SITE),
    title: t.title,
    description: t.description,
    alternates: { canonical: url, languages: { en: `${SITE}/`, ru: `${SITE}/ru/`, "x-default": `${SITE}/` } },
    openGraph: {
      type: "profile",
      url,
      title: t.title,
      description: t.description,
      siteName: "Hayk Grigoryan",
      locale: locale === "en" ? "en_US" : "ru_RU",
      images: [{ url: og, width: 1200, height: 630, alt: t.title }],
    },
    twitter: { card: "summary_large_image", title: t.title, description: t.description, images: [og] },
    icons: { icon: "/favicon.svg" },
    authors: [{ name: "Hayk Grigoryan" }],
  };
}

export function personLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: locale === "en" ? "Hayk Grigoryan" : "Айк Григорян",
    jobTitle: DICT[locale].role,
    url: locale === "en" ? `${SITE}/` : `${SITE}/ru/`,
    image: `${SITE}/hayk.jpg`,
    email: "mailto:hike.grigoryan@gmail.com",
    address: { "@type": "PostalAddress", addressLocality: "Yerevan", addressCountry: "AM" },
    sameAs: ["https://github.com/HikeGrig", "https://www.linkedin.com/in/hayk-grigoryan-5b64aa3a5"],
    knowsAbout: ["Laravel", "PHP", "React", "Next.js", "Vue.js", "Nuxt", "Redis", "Payments"],
  };
}
