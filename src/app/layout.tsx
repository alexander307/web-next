import type { Metadata } from "next";
import "./globals.css";
import MuiThemeProvider from "../components/MuiThemeProvider";
import AppLayout from "../components/Layout";
import { MockAuthProvider } from "../auth/mock-auth-context";
import MockServiceWorker from "../mocks/MockServiceWorker";

// Метаданные документа: заголовок и описание.
// Document metadata: title and description.
export const metadata: Metadata = {
  title: "Next.js App",
  description: "Application built with Next.js.",
};

// Корневой layout — задаёт оболочку HTML для всех страниц приложения.
// Root layout — provides the HTML wrapper for all application pages.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <MuiThemeProvider>
          <MockServiceWorker />
          <MockAuthProvider>
            <AppLayout>{children}</AppLayout>
          </MockAuthProvider>
        </MuiThemeProvider>
      </body>
    </html>
  );
}
