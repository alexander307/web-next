import type { Metadata } from "next";
import "./globals.css";
import MuiThemeProvider from "../components/MuiThemeProvider";
import AppLayout from "../components/Layout";
import { MockAuthProvider } from "../auth/mock-auth-context";
import { ChatProvider } from "../lib/chat-context";
import FloatingChatButton from "../components/FloatingChatButton";
import MockServiceWorker from "../mocks/MockServiceWorker";

// Флаг включения MSW-моков в Docker-образе.
// Flag to enable MSW mocks in the Docker image.
const DOCKER_MOCK = process.env.DOCKER_MOCK === "1";

// Метаданные документа: заголовок, описание, ключевые слова, OG, Twitter, hreflang.
// Document metadata: title, description, keywords, openGraph, Twitter cards, hreflang alternates.
export const metadata: Metadata = {
  title: {
    default: "Ковальчук Александр — Frontend / Fullstack developer | Москва",
    template: "%s | Ковальчук Александр",
  },
  description:
    "Ковальчук Александр — Frontend / Fullstack разработчик из Москвы. " +
    "Опыт 12+ лет. Next.js, React, TypeScript, Node.js, CSS, HTML, SQL, PHP. " +
    "Портфолио, резюме, тестовые пользователи.",
  keywords: [
    "Frontend developer",
    "Fullstack developer",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "JavaScript",
    "CSS",
    "HTML",
    "Redux",
    "Москва",
    "разработчик",
    "портфолио",
    "резюме",
  ],
  authors: [{ name: "Ковальчук Александр", url: "https://github.com/alexander307" }],
  verification: {
    google: "__QvBVz2NsDRZoAaAZuzPte_suRsq_oN6mpFGLkMcCE",
  },
  alternates: {
    canonical: "/",
    languages: {
      ru: "/",
      en: "/en",
    },
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    alternateLocale: ["en_US"],
    title: "Ковальчук Александр — Frontend / Fullstack developer",
    description:
      "Frontend / Fullstack разработчик из Москвы. Next.js, React, TypeScript, Node.js.",
    siteName: "Ковальчук Александр",
    images: [
      {
        url: "/resume/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Ковальчук Александр — Frontend / Fullstack developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ковальчук Александр — Frontend / Fullstack developer",
    description:
      "Frontend / Fullstack разработчик из Москвы. Next.js, React, TypeScript, Node.js.",
    images: ["/resume/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

// JSON-LD structured data: Person schema.
// Структурированные данные JSON-LD: схема Person.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ковальчук Александр Анатольевич",
  jobTitle: "Frontend / Fullstack developer",
  description:
    "Frontend / Fullstack разработчик с опытом 12+ лет. Next.js, React, TypeScript, Node.js.",
  location: {
    "@type": "City",
    name: "Москва",
  },
  sameAs: [
    "https://github.com/alexander307",
    "https://t.me/smithy_alex",
    "https://hh.ru/resume/3bf9acbfff0216f6e30039ed1f74746255364a",
  ],
  knowsAbout: [
    "Next.js",
    "React",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "CSS",
    "HTML",
    "Redux",
    "SQL",
    "PHP",
    "Git",
    "Linux",
  ],
};

// Корневой layout — задаёт оболочку HTML для всех страниц приложения.
// Root layout — provides the HTML wrapper for all application pages.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" dir="ltr">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <MuiThemeProvider>
          {DOCKER_MOCK ? <MockServiceWorker /> : null}
          <MockAuthProvider>
            <ChatProvider>
              <AppLayout>{children}</AppLayout>
              <FloatingChatButton />
            </ChatProvider>
          </MockAuthProvider>
        </MuiThemeProvider>
      </body>
    </html>
  );
}
