const { startWorker } = vi.hoisted(() => ({ startWorker: vi.fn() }));

vi.mock("../../src/mocks/browser", () => ({
  worker: { start: startWorker },
}));

describe("browser mock worker startup", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
  });

  it("shares the pending worker startup promise", async () => {
    let resolveStart!: () => void;
    startWorker.mockReturnValue(new Promise<void>((resolve) => (resolveStart = resolve)));

    const { startBrowserMockWorker } = await import("../../src/mocks/startBrowserMockWorker");
    const firstStart = startBrowserMockWorker();
    const secondStart = startBrowserMockWorker();

    expect(firstStart).toBe(secondStart);
    await vi.waitFor(() => expect(startWorker).toHaveBeenCalledTimes(1));
    expect(startWorker).toHaveBeenCalledWith({ onUnhandledRequest: "bypass" });

    resolveStart();
    await expect(firstStart).resolves.toBeUndefined();
  });

  it("allows a new startup attempt after a failure", async () => {
    startWorker
      .mockRejectedValueOnce(new Error("worker failed"))
      .mockResolvedValueOnce(undefined);

    const { startBrowserMockWorker } = await import("../../src/mocks/startBrowserMockWorker");

    await expect(startBrowserMockWorker()).rejects.toThrow("worker failed");
    await expect(startBrowserMockWorker()).resolves.toBeUndefined();
    expect(startWorker).toHaveBeenCalledTimes(2);
  });
});
