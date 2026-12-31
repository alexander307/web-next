// Layout для английской версии главной страницы — экспортирует SEO-метаданные.
// Layout for the English version of the root page — exports SEO metadata.
import type { Metadata } from "next";
import { enMetadata } from "./metadata";

export const metadata: Metadata = enMetadata;

// Пустой layout — только metadata, контент оборачивается в AppLayout в page.tsx.
// Empty layout — metadata only, content is wrapped in AppLayout in page.tsx.
export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
