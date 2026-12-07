import type { Metadata } from "next";
import "./globals.css";
import MuiThemeProvider from "../components/MuiThemeProvider";
import AppLayout from "../components/Layout";
import { MockAuthProvider } from "../auth/mock-auth-context";
import MockServiceWorker from "../mocks/MockServiceWorker";

// Флаг включения MSW-моков в Docker-образе.
// Flag to enable MSW mocks in the Docker image.
const DOCKER_MOCK = process.env.DOCKER_MOCK === "1";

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
          {DOCKER_MOCK ? <MockServiceWorker /> : null}
          <MockAuthProvider>
            <AppLayout>{children}</AppLayout>
          </MockAuthProvider>
        </MuiThemeProvider>
      </body>
    </html>
  );
}
