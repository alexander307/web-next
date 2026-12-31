// SEO-метаданные для английской версии главной страницы.
// SEO metadata for the English version of the root page.
import type { Metadata } from "next";

export const enMetadata: Metadata = {
  title: "Alexander Kovalchuk — Frontend / Fullstack Developer | Moscow",
  description:
    "Alexander Kovalchuk — Frontend / Fullstack developer from Moscow. " +
    "12+ years experience. Next.js, React, TypeScript, Node.js. " +
    "Portfolio, resume, test users.",
  alternates: {
    canonical: "/en",
    languages: {
      ru: "/",
      en: "/en",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["ru_RU"],
    title: "Alexander Kovalchuk — Frontend / Fullstack Developer",
    description:
      "Frontend / Fullstack developer from Moscow. Next.js, React, TypeScript, Node.js.",
    siteName: "Alexander Kovalchuk",
    images: [
      {
        url: "/resume/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Alexander Kovalchuk — Frontend / Fullstack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alexander Kovalchuk — Frontend / Fullstack Developer",
    description:
      "Frontend / Fullstack developer from Moscow. Next.js, React, TypeScript, Node.js.",
    images: ["/resume/og-image.svg"],
  },
};
