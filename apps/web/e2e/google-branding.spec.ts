import { expect, test } from "@playwright/test";

test.use({ javaScriptEnabled: false });

for (const locale of ["ru", "en"] as const) {
  test(`${locale}: public Google integration disclosure without JS or account`, async ({ page }) => {
    const prefix = locale === "ru" ? "" : "/en";
    const home = prefix || "/";
    const response = await page.goto(home);
    expect(response?.status()).toBe(200);
    expect(new URL(page.url()).pathname).toBe(home);
    expect(response?.request().redirectedFrom()).toBeNull();
    await expect(page.locator("h1")).toHaveCount(1);
    const disclosure = page.locator("#google-api");
    await expect(disclosure).toBeVisible();
    await expect(disclosure.getByRole("heading")).toContainText("WebDiag");
    await expect(disclosure).toContainText("Google PageSpeed Insights API");
    await expect(disclosure).toContainText("Google Ads API");
    await expect(disclosure).toContainText("AI NCII");
    await expect(disclosure).toContainText(locale === "ru" ? "Вход через Google не предоставляется" : "Google sign-in is not offered");
    await expect(disclosure.locator(`a[href="${prefix}/privacy"]`)).toBeVisible();
    await expect(disclosure.locator(`a[href="${prefix}/terms"]`)).toBeVisible();
    await page.setViewportSize({ width: 375, height: 812 });
    await expect(disclosure).toBeVisible();
    await disclosure.locator(`a[href="${prefix}/privacy"]`).click();
    expect(new URL(page.url()).pathname).toBe(`${prefix}/privacy`);
    const google = page.locator("#privacy-google");
    await expect(google).toBeVisible();
    await expect(google).toContainText("GenerateKeywordIdeas");
    await expect(google).toContainText("GenerateKeywordHistoricalMetrics");
    await expect(google).toContainText("Limited Use");
    await expect(google).toContainText("AI NCII");
    await expect(google).toContainText("Lighthouse");
    const terms = await page.goto(`${prefix}/terms`);
    expect(terms?.status()).toBe(200);
    await expect(page.locator("main")).toContainText("AI NCII");
  });
}
