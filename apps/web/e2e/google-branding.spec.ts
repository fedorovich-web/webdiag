import { expect, test } from "@playwright/test";

test.use({ javaScriptEnabled: false });

for (const locale of ["ru", "en"] as const) {
  test(`${locale}: public Google disclosure and original homepage`, async ({ page }) => {
    const prefix = locale === "ru" ? "" : "/en";
    const home = prefix || "/";
    const response = await page.goto(home);
    expect(response?.status()).toBe(200);
    await expect(page.locator("#google-api")).toHaveCount(0);
    const about = await page.goto(`${prefix}/about`);
    expect(about?.status()).toBe(200);
    await page.locator(`a[href="${prefix}/google-services"]`).click();
    expect(new URL(page.url()).pathname).toBe(`${prefix}/google-services`);
    const disclosure = await page.goto(`${prefix}/google-services`);
    expect(disclosure?.status()).toBe(200);
    expect(disclosure?.headers()["cache-control"]).toContain("no-store");
    expect(disclosure?.request().redirectedFrom()).toBeNull();
    await expect(page.locator("h1")).toHaveText("WebDiag");
    await expect(page.locator("#google-api")).toContainText("Google PageSpeed Insights API");
    await expect(page.locator("#google-api")).toContainText("GenerateKeywordIdeas");
    await expect(page.locator("#google-api")).toContainText("AI NCII");
    await page.setViewportSize({ width: 375, height: 812 });
    await expect(page.locator("#google-api")).toBeVisible();
    await expect(page.locator(`main header a[href="https://webdiag.ru${prefix}/privacy"]`)).toBeVisible();
    await expect(page.locator(`main header a[href="https://webdiag.ru${prefix}/terms"]`)).toBeVisible();
    const privacy = await page.goto(`${prefix}/privacy`);
    expect(privacy?.status()).toBe(200);
    expect(privacy?.headers()["cache-control"]).toContain("no-store");
    const google = page.locator("#privacy-google");
    await expect(google).toContainText("GenerateKeywordHistoricalMetrics");
    await expect(google).toContainText("Limited Use");
    await expect(google).toContainText("https://www.googleapis.com/auth/adwords");
    await expect(google).toContainText("AI NCII");
    const terms = await page.goto(`${prefix}/terms`);
    expect(terms?.status()).toBe(200);
    expect(terms?.headers()["cache-control"]).toContain("no-store");
    await expect(page.locator("main")).toContainText("AI NCII");
  });
}
