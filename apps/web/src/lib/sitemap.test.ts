import { afterEach, describe, expect, test, vi } from "vitest";

describe("public sitemap", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  test("publishes both localized contact routes", async () => {
    vi.stubEnv("PUBLIC_RELEASE", "true");
    vi.resetModules();

    const { default: sitemap } = await import("../../app/sitemap");
    const paths = sitemap().map((entry) => new URL(entry.url).pathname);

    expect(paths).toContain("/contacts");
    expect(paths).toContain("/en/contacts");
  });

  test("publishes both localized about routes", async () => {
    vi.stubEnv("PUBLIC_RELEASE", "true");
    vi.resetModules();

    const { default: sitemap } = await import("../../app/sitemap");
    const paths = sitemap().map((entry) => new URL(entry.url).pathname);

    expect(paths).toContain("/about");
    expect(paths).toContain("/en/about");
    expect(paths).toContain("/google-services");
    expect(paths).toContain("/en/google-services");
  });

  test("publishes both localized privacy and terms routes", async () => {
    vi.stubEnv("PUBLIC_RELEASE", "true");
    vi.resetModules();
    const { default: sitemap } = await import("../../app/sitemap");
    const entries = sitemap();
    for (const route of ["/privacy", "/en/privacy", "/terms", "/en/terms"]) {
      const item = entries.find((entry) => new URL(entry.url).pathname === route);
      expect(item).toBeDefined();
      const ru = route.replace(/^\/en/, "");
      expect(item?.alternates?.languages?.ru).toBe("https://webdiag.ru" + ru);
      expect(item?.alternates?.languages?.en).toBe("https://webdiag.ru/en" + ru);
    }
  });

  test("does not publish retired blog routes", async () => {
    vi.stubEnv("PUBLIC_RELEASE", "true");
    vi.resetModules();

    const { default: sitemap } = await import("../../app/sitemap");
    const blogPath = /^\/(?:en\/)?blog(?:\/|$)/;
    const paths = sitemap().map((entry) => new URL(entry.url).pathname);

    expect(paths.filter((path) => blogPath.test(path))).toEqual([]);
  });
});
