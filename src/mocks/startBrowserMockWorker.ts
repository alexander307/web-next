let startPromise: Promise<void> | null = null;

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
