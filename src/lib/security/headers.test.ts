import { describe, expect, it } from "vitest";
import { contentSecurityPolicy, securityHeaders } from "./headers";

describe("contentSecurityPolicy", () => {
  const production = contentSecurityPolicy(false);

  it("only loads resources from this site", () => {
    expect(production).toContain("default-src 'self'");
    expect(production).toContain("connect-src 'self'");
    expect(production).not.toMatch(/https?:\/\//);
  });

  it("blocks plugins, framing and base tag tricks", () => {
    expect(production).toContain("object-src 'none'");
    expect(production).toContain("frame-ancestors 'none'");
    expect(production).toContain("base-uri 'self'");
    expect(production).toContain("form-action 'self'");
  });

  it("does not allow eval in production", () => {
    expect(production).not.toContain("unsafe-eval");
    expect(production).toContain("upgrade-insecure-requests");
  });

  it("allows eval and websockets only in development", () => {
    const development = contentSecurityPolicy(true);
    expect(development).toContain("'unsafe-eval'");
    expect(development).toContain("ws:");
    expect(development).not.toContain("upgrade-insecure-requests");
  });
});

describe("securityHeaders", () => {
  const byKey = (isDev: boolean) =>
    Object.fromEntries(
      securityHeaders(isDev).map((header) => [header.key, header.value]),
    );

  it("sets the standard protections", () => {
    const headers = byKey(false);
    expect(headers["X-Content-Type-Options"]).toBe("nosniff");
    expect(headers["X-Frame-Options"]).toBe("DENY");
    expect(headers["Referrer-Policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["Strict-Transport-Security"]).toMatch(/max-age=\d{8,}/);
  });

  it("switches off powerful browser features the site does not use", () => {
    expect(byKey(false)["Permissions-Policy"]).toContain("camera=()");
  });
});
