import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/headers", () => ({
  headers: async () =>
    new Headers({ cookie: "lumora.session_token=abc", "x-forwarded-for": "203.0.113.9" }),
}));

const { ApiError, apiGet, apiRequest } = await import("./server");

const fetchMock = vi.fn();
vi.stubGlobal("fetch", fetchMock);

beforeEach(() => fetchMock.mockReset());

describe("apiRequest", () => {
  it("forwards the visitor's cookies and never caches", async () => {
    fetchMock.mockResolvedValue(new Response("{}"));
    await apiRequest("/api/bookings");
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe("http://localhost:4000/api/bookings");
    expect(init.headers.cookie).toBe("lumora.session_token=abc");
    expect(init.cache).toBe("no-store");
  });

  it("passes the visitor's address on to the api", async () => {
    fetchMock.mockResolvedValue(new Response("{}"));
    await apiRequest("/api/bookings");
    expect(fetchMock.mock.calls[0]![1].headers["x-forwarded-for"]).toBe("203.0.113.9");
  });
});

describe("apiGet", () => {
  it("returns parsed json", async () => {
    fetchMock.mockResolvedValue(Response.json({ bookings: [] }));
    expect(await apiGet("/api/bookings")).toEqual({ bookings: [] });
  });

  it("throws the server's message with the status", async () => {
    fetchMock.mockResolvedValue(
      Response.json({ error: "Please sign in." }, { status: 401 }),
    );
    const failure = await apiGet("/api/bookings").catch((error: unknown) => error);
    expect(failure).toBeInstanceOf(ApiError);
    expect(failure).toMatchObject({ status: 401, message: "Please sign in." });
  });

  it("falls back to a generic message when the body is not json", async () => {
    fetchMock.mockResolvedValue(
      new Response("<html>bad gateway</html>", { status: 502 }),
    );
    await expect(apiGet("/api/bookings")).rejects.toThrow("status 502");
  });
});
