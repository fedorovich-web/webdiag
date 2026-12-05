import { expect, test } from "@playwright/test";

for (const locale of ["ru", "en"] as const) {
  test(`${locale}: public legal documents and footer navigation`, async ({ page }) => {
    const prefix = locale === "ru" ? "" : "/en";
    const response = await page.goto(`${prefix}/privacy`);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("#privacy-google")).toContainText("Limited Use");
    await expect(page.locator("#privacy-google a[href='https://developers.google.com/terms/api-services-user-data-policy']")).toBeVisible();
    const footer = page.locator("footer.site-footer");
    const company = footer.locator(".footer-column").filter({
      has: page.getByText(locale === "ru" ? "Компания" : "Company", { exact: true }),
    });
    await expect(company.locator(`a[href="${prefix}/privacy"]`)).toBeVisible();
    await expect(company.locator(`a[href="${prefix}/terms"]`)).toBeVisible();
    await expect(footer.locator(".footer-bottom a")).toHaveCount(0);
    await company.locator(`a[href="${prefix}/terms"]`).click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/terms$`));
    await expect(page.locator("h1")).toHaveText(locale === "ru" ? "Условия использования" : "Terms of Service");
    await expect(page.locator("main")).toContainText("Limited Use");
    await expect(page.locator(`main a[href="${prefix}/privacy"]`)).toBeVisible();
  });
}
