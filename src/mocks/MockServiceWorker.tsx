"use client";

// Инициализирует браузерный MSW, не блокируя отображение страниц.
// Initializes browser MSW without blocking page rendering.
import { useEffect } from "react";
import { startBrowserMockWorker } from "./startBrowserMockWorker";

export default function MockServiceWorker() {
  useEffect(() => {
    void startBrowserMockWorker().catch((error: unknown) => {
      console.error("Failed to start mock service worker", error);
    });
  }, []);

  return null;
}
