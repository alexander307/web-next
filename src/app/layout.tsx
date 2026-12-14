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
