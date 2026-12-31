# i18n-homepage Specification

## Purpose

Управляет мультиязычной главной страницей сайта: отдельный маршрут `/en` с полным переводом контента, hreflang-связями с русской версией и SEO-оптимизацией для англоязычных поисковых запросов.

## Requirements

### Requirement: English homepage route

The system MUST provide a fully translated English version of the homepage at `/en`.

#### Scenario: English page is accessible
- **WHEN** a user or crawler requests `/en`
- **THEN** the system MUST render the English version of the homepage with `lang="en"`

#### Scenario: English page has equivalent sections
- **WHEN** the English homepage loads
- **THEN** it MUST display all sections from the Russian version: resume, test users, technologies, database projects, similar projects, and backend section

#### Scenario: English page has SEO metadata
- **WHEN** a search engine crawler requests `/en`
- **THEN** the page MUST include English-language title, description, and openGraph meta tags

### Requirement: Resume link in English version

The system MUST provide the resume PDF link in the English version.

#### Scenario: Resume download link present
- **WHEN** a user views the English homepage
- **THEN** the resume section MUST include a link to `/resume/resume.pdf` with English label "Download"

### Requirement: SEO page with canonical link

The system MUST provide an SEO content page at `/seo` that canonicalizes to the root page.

#### Scenario: SEO page has canonical link
- **WHEN** a crawler requests `/seo`
- **THEN** the page MUST include `<link rel="canonical" href="/">`

#### Scenario: SEO page has FAQ section
- **WHEN** a crawler parses the `/seo` page
- **THEN** the page MUST include a FAQ section with questions relevant to the developer's expertise (Next.js, React, TypeScript, Fullstack development)
