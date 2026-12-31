// SEO-страница — контент для поисковых систем, FAQ, canonical на главную.
// SEO page — content for search engines, FAQ, canonical to root.
import type { Metadata } from "next";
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

// Метаданные SEO-страницы — каноническая ссылка на главную.
// SEO page metadata — canonical link to root page.
export const metadata: Metadata = {
  title: "О разработчике — Frontend / Fullstack | Ковальчук Александр",
  description:
    "Ковальчук Александр — Frontend / Fullstack разработчик. " +
    "Next.js, React, TypeScript, Node.js. Опыт 12+ лет. FAQ по разработке.",
  alternates: {
    canonical: "/",
  },
};

// FAQ данные — вопросы и ответы для SEO.
// FAQ data — questions and answers for SEO.
const faqData = [
  {
    question: "Чем занимается Ковальчук Александр?",
    answer:
      "Ковальчук Александр — Frontend / Fullstack разработчик из Москвы с опытом более 12 лет. " +
      "Специализируется на Next.js, React, TypeScript, Node.js. Разрабатывает веб-приложения, " +
      "создаёт интерактивные интерфейсы и серверную часть.",
  },
  {
    question: "Какие технологии использует разработчик?",
    answer:
      "Основные технологии: Next.js 16, React 19, TypeScript, MUI v6, Node.js, " +
      "JavaScript ES6+, CSS3, HTML5, Redux, SQL, Git, Linux. Также есть опыт с PHP, " +
      "Laravel, Symfony, socket.io, Playwright, Vitest, MSW.",
  },
  {
    question: "Что такое Next.js и зачем он нужен?",
    answer:
      "Next.js — фреймворк на базе React для создания серверных и статических веб-приложений. " +
      "Обеспечивает SSR (Server-Side Rendering), SSG (Static Site Generation), " +
      "интеллектуальную маршрутизацию и оптимизацию производительности. " +
      "Идеально подходит для SEO-дружественных сайтов и SPA-приложений.",
  },
  {
    question: "Чем Frontend-разработка отличается от Fullstack?",
    answer:
      "Frontend-разработчик создаёт пользовательский интерфейс — то, что видит пользователь в браузере. " +
      "Fullstack-разработчик работает и с frontend, и с backend — серверной частью, базами данных, " +
      "API. Это позволяет создавать полноценные приложения от интерфейса до сервера.",
  },
  {
    question: "Как связаться с разработчиком?",
    answer:
      "Связаться можно через GitHub (github.com/alexander307), " +
      "Telegram (@smithy_alex) или HH.ru. Полное резюме доступно для скачивания в формате PDF.",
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
        <link rel="canonical" href="/" />

        {/* JSON-LD FAQ schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        {/* Hero section */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h4" component="h1" gutterBottom>
              Ковальчук Александр — Frontend / Fullstack разработчик
            </Typography>
            <Typography variant="body1" sx={{ mb: 2, color: "text.secondary" }}>
              Москва · 12+ лет опыта · Next.js · React · TypeScript · Node.js
            </Typography>
            <Typography variant="body1" sx={{ mb: 2 }}>
              Профессиональная разработка веб-приложений с фокусом на производительность,
              SEO-оптимизацию и современный пользовательский опыт. Специализация на
              экосистеме React и Next.js для создания быстрых, доступных и
              поисково-оптимизированных приложений.
            </Typography>
            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              <Link href="/" underline="always">
                Главная — Портфолио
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
              Часто задаваемые вопросы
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
