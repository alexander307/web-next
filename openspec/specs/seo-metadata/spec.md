# seo-metadata Specification

## Purpose

Управляет SEO-метаданными сайта: meta-теги, structured data (JSON-LD), sitemap, robots.txt, openGraph и Twitter cards для корректной индексации поисковыми системами и красивых карточек при шаринге в соцсетях.

## Requirements

### Requirement: Page metadata for SEO

The system MUST provide SEO-optimized metadata for the root page including title, description, keywords, and language attributes.

#### Scenario: Root page has SEO title
- **WHEN** a search engine crawler requests the root page `/`
- **THEN** the page MUST include a `<title>` tag with the format "Ковальчук Александр — Frontend / Fullstack developer | Москва"

#### Scenario: Root page has meta description
- **WHEN** a search engine crawler requests the root page `/`
- **THEN** the page MUST include a `<meta name="description">` tag with a keyword-rich description mentioning Frontend, Fullstack, Next.js, React, TypeScript, and Node.js

#### Scenario: Root page has language attribute
- **WHEN** a browser loads the root page `/`
- **THEN** the `<html>` tag MUST have `lang="ru"`

### Requirement: Open Graph and Twitter cards

The system MUST provide openGraph and Twitter card metadata for social sharing.

#### Scenario: openGraph title and description
- **WHEN** the root page is shared in a social network or messenger
- **THEN** the page MUST include `og:title`, `og:description`, `og:type`, and `og:locale` meta tags

#### Scenario: Twitter card metadata
- **WHEN** the root page is shared on Twitter/X
- **THEN** the page MUST include `twitter:card` (summary_large_image), `twitter:title`, and `twitter:description` meta tags

### Requirement: JSON-LD structured data

The system MUST provide JSON-LD structured data for the developer profile.

#### Scenario: Person schema is present
- **WHEN** a search engine crawler parses the root page
- **THEN** the page MUST include a JSON-LD script with `@type: "Person"` containing name, jobTitle, location, sameAs links, and skills

#### Scenario: Person schema includes social links
- **WHEN** Google renders the Person structured data
- **THEN** the sameAs array MUST include the GitHub URL (`https://github.com/alexander307`) and Telegram handle

### Requirement: Sitemap

The system MUST provide a dynamically generated sitemap.xml listing all pages.

#### Scenario: Sitemap includes all pages
- **WHEN** a crawler requests `/sitemap.xml`
- **THEN** the response MUST include `<url>` entries for all application pages: `/`, `/en`, `/chat`, `/dashboard`, `/pricing`, `/login`, `/register`, `/payment`, `/seo`, and `/resume/resume.pdf`

#### Scenario: Sitemap is valid XML
- **WHEN** a crawler parses `/sitemap.xml`
- **THEN** the response MUST be valid XML with the correct `application/xml` content type

### Requirement: Robots.txt

The system MUST provide a robots.txt file allowing crawler indexing.

#### Scenario: Robots allows indexing
- **WHEN** a crawler requests `/robots.txt`
- **THEN** the response MUST include `User-agent: *` with `Allow: /` and a `Sitemap` directive pointing to the sitemap URL

### Requirement: Alternate language links

The system MUST declare language alternates between Russian and English versions.

#### Scenario: hreflang tags present on Russian page
- **WHEN** a crawler requests the Russian root page `/`
- **THEN** the page MUST include `<link rel="alternate" hreflang="ru" href="/">` and `<link rel="alternate" hreflang="en" href="/en">`

#### Scenario: hreflang tags present on English page
- **WHEN** a crawler requests the English root page `/en`
- **THEN** the page MUST include `<link rel="alternate" hreflang="en" href="/en">` and `<link rel="alternate" hreflang="ru" href="/">`
