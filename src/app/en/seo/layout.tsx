// Layout для /en/seo — экспортирует SEO-метаданные.
// Layout for /en/seo — exports SEO metadata.
import type { Metadata } from "next";
import { enSeoMetadata } from "./metadata";

export const metadata: Metadata = enSeoMetadata;

// Пустой layout — только metadata.
// Empty layout — metadata only.
export default function EnSeoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
