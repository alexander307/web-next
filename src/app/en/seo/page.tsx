// Английская SEO-страница — контент для поисковых систем, FAQ, canonical на /en.
// English SEO page — content for search engines, FAQ, canonical to /en.
"use client";

import {
  Card,
  CardContent,
  Typography,
  Container,
  Box,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Link,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

// SEO-метаданные для английской SEO-страницы.
// SEO metadata for the English SEO page.
export const enSeoMetadata = {
  title: "About the Developer — Frontend / Fullstack | Alexander Kovalchuk",
  description:
    "Alexander Kovalchuk — Frontend / Fullstack developer. " +
    "Next.js, React, TypeScript, Node.js. 12+ years experience. Development FAQ.",
  alternates: {
    canonical: "/en",
    languages: {
      ru: "/",
      en: "/en",
    },
  },
};

// FAQ данные — вопросы и ответы для SEO.
// FAQ data — questions and answers for SEO.
const faqData = [
  {
    question: "What does Alexander Kovalchuk do?",
    answer:
      "Alexander Kovalchuk is a Frontend / Fullstack developer from Moscow with over 12 years of experience. " +
      "He specializes in Next.js, React, TypeScript, and Node.js. He develops web applications, " +
      "creates interactive interfaces and backend services.",
  },
  {
    question: "What technologies does the developer use?",
    answer:
      "Core technologies: Next.js 16, React 19, TypeScript, MUI v6, Node.js, " +
      "JavaScript ES6+, CSS3, HTML5, Redux, SQL, Git, Linux. Also experienced with PHP, " +
      "Laravel, Symfony, socket.io, Playwright, Vitest, MSW.",
  },
  {
    question: "What is Next.js and why is it needed?",
    answer:
      "Next.js is a React-based framework for building server-side and static web applications. " +
      "It provides SSR (Server-Side Rendering), SSG (Static Site Generation), " +
      "intelligent routing, and performance optimization. " +
      "Ideal for SEO-friendly websites and SPA applications.",
  },
  {
    question: "What is the difference between Frontend and Fullstack development?",
    answer:
      "A Frontend developer creates the user interface — what the user sees in the browser. " +
      "A Fullstack developer works on both frontend and backend — server-side, databases, " +
      "and APIs. This enables building complete applications from interface to server.",
  },
  {
    question: "How to contact the developer?",
    answer:
      "You can reach out via GitHub (github.com/alexander307), " +
      "Telegram (@smithy_alex), or HH.ru. A full resume is available for download in PDF format.",
  },
];

// JSON-LD FAQ schema для featured snippets.
// JSON-LD FAQ schema for featured snippets.
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function SeoPage() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4, mb: 4 }}>
        {/* Canonical link */}
        <link rel="canonical" href="/en" />

        {/* JSON-LD FAQ schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        {/* Hero section */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h4" component="h1" gutterBottom>
              Alexander Kovalchuk — Frontend / Fullstack Developer
            </Typography>
            <Typography variant="body1" sx={{ mb: 2, color: "text.secondary" }}>
              Moscow · 12+ years experience · Next.js · React · TypeScript · Node.js
            </Typography>
            <Typography variant="body1" sx={{ mb: 2 }}>
              Professional web application development with a focus on performance,
              SEO optimization, and modern user experience. Specializing in
              the React and Next.js ecosystem to build fast, accessible, and
              search-engine-optimized applications.
            </Typography>
            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              <Link href="/en" underline="always">
                Home — Portfolio
              </Link>
              <Link href="https://github.com/alexander307" target="_blank" rel="noopener noreferrer" underline="always">
                GitHub
              </Link>
              <Link href="https://t.me/smithy_alex" target="_blank" rel="noopener noreferrer" underline="always">
                Telegram
              </Link>
            </Box>
          </CardContent>
        </Card>

        {/* FAQ section */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h5" component="h2" gutterBottom>
              Frequently Asked Questions
            </Typography>
            {faqData.map((faq, index) => (
              <Accordion key={index} sx={{ mb: 1 }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography variant="subtitle1">{faq.question}</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography variant="body2" color="text.secondary">
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}
