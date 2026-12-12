// Кэшированный промис запуска воркера MSW в браузере.
// Cached promise for starting the MSW worker in the browser.
let startPromise: Promise<void> | null = null;

// Запускает MSW-воркер в браузере с мемоизацией через общий промис.
// Starts the MSW worker in the browser with memoization via a shared promise.
export function startBrowserMockWorker(): Promise<void> {
  if (!startPromise) {
    startPromise = import("./browser")
      .then(({ worker }) => worker.start({ onUnhandledRequest: "bypass" }))
      .then(() => undefined)
      .catch((error: unknown) => {
        startPromise = null;
        throw error;
      });
  }

  return startPromise;
}
