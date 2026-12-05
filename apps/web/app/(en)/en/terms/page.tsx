import type { Metadata } from "next";
import { pageMetadata } from "../../../../src/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata({
  locale: "en",
  title: "Terms of Service",
  description: "WebDiag service terms: accounts, website audits, Google APIs, pricing, payments and user rights.",
  canonical: "/en/terms",
  ruPath: "/terms",
  enPath: "/en/terms",
});

export default function Page() {
  return (
    <main className="shell page-main wd-internal-page wd-legal-page">
      <header className="page-heading wd-internal-hero wd-internal-hero-split" data-hero="privacy">
        <div className="wd-internal-hero-copy">
          <span className="eyebrow">WebDiag</span>
          <h1>Terms of Service</h1>
          <p>Updated 5 December 2026.</p>
        </div>
        <div className="wd-internal-hero-visual" aria-hidden="true">
          <img src="/design/hero/privacy.webp" alt="" width="1600" height="1000" fetchPriority="high" decoding="async" />
        </div>
      </header>
      <section className="wd-internal-grid wd-legal-grid" aria-label="Terms of Service">
        <article>
          <h2>1. Service and operator</h2>
          <p>WebDiag provides technical website diagnostics, SEO audits, monitoring, reports and supporting tools. It is operated by Roman Olegovich Fedorovich, an individual. Contact: <a href="mailto:support@webdiag.ru">support@webdiag.ru</a>.</p>
          <p>These terms cover webdiag.ru and app.webdiag.ru. Personal data processing is described in the <a href="/en/privacy">Privacy Policy</a>. It does not replace separate consent where required.</p>
        </article>
        <article>
          <h2>2. Accounts and access</h2>
          <p>Some features require an account. Provide accurate information, protect your password and do not share access without authorization. If compromise is suspected, change your password, revoke unnecessary sessions and contact support.</p>
          <p>Available features, limits and plan duration are determined by the interface and the purchased product terms. Do not bypass limits or use another person’s account without permission.</p>
        </article>
        <article>
          <h2>3. Acceptable use</h2>
          <p>Only check sites and resources for which you have permission to perform the relevant operations. Unauthorized access, abusive network checks, disruption, circumvention of safeguards, bulk requests beyond applicable limits and infringement of third-party rights are prohibited.</p>
          <p>Do not submit passwords, tokens, payment credentials or confidential material without an appropriate basis. Use of the service must comply with applicable law.</p>
        </article>
        <article>
          <h2>4. Content, reports and AI</h2>
          <p>You retain your rights in your own material. You authorize processing to the extent necessary for the requested operation. Do not upload material you are not entitled to use.</p>
          <p>Diagnostic results reflect available data and check conditions. They do not guarantee complete detection, site security, indexing, search rankings or commercial outcomes. AI outputs may be inaccurate and require review. Check reports before sharing a public link; revocation does not erase copies already made.</p>
        <p>Do not create, edit, distribute or request intimate imagery of real people without their consent, including AI NCII, or use the service for sexual exploitation, harassment or infringement of image rights. Report abuse to <a href="mailto:support@webdiag.ru">support@webdiag.ru</a>. Access may be restricted under section 8.</p>
        </article>
        <article>
          <h2>5. Google APIs and external services</h2>
          <p>WebDiag may use Google PageSpeed Insights for performance diagnostics. Google Ads API access for internal keyword research is planned subject to Google approval. The public version does not offer Google Ads connections or campaign management.</p>
          <p>Use of Google APIs is subject to the <a href="https://developers.google.com/terms">Google APIs Terms of Service</a>, <a href="https://developers.google.com/google-ads/api/docs/api-policy/terms">Google Ads API Terms</a> and <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including Limited Use. Data handling, storage, transfers and deletion are described in the <a href="/en/privacy#privacy-google">Privacy Policy</a>. Access and data must not be transferred to other persons or projects outside the permitted purpose.</p>
        </article>
        <article>
          <h2>6. Plans, payment and refunds</h2>
          <p>Free and paid features, price, currency, access period and available credits are displayed on the <a href="/en/pricing">pricing page</a> and at checkout. Review them before confirming payment. Lava.top processes payments; card details are not entered in WebDiag.</p>
          <p>Renewal, credit consumption and expiry depend on the selected product terms. For incorrect charges, access issues, cancellation or refund requests, contact support@webdiag.ru with the invoice identifier, without payment secrets. These terms do not restrict mandatory consumer rights under applicable law.</p>
        </article>
        <article>
          <h2>7. Intellectual property and availability</h2>
          <p>Rights in WebDiag software, design and materials belong to their respective owners. Use of the service does not transfer exclusive rights. Third-party materials remain subject to the relevant rights and terms.</p>
          <p>Service availability may depend on external sources, networks and infrastructure. Interruptions and feature changes may occur. The operator seeks to address failures but does not promise error-free operation or absolute availability. Limitations of liability apply only to the extent permitted by law.</p>
        </article>
        <article>
          <h2>8. Ending use and updates</h2>
          <p>You may stop using the service and request account and data deletion under the Privacy Policy. Access may be restricted for violations, security threats or mandatory legal requirements; applicable rights and obligations remain.</p>
          <p>The current version is published on this page. Material changes are communicated where required by law. Send requests and complaints to <a href="mailto:support@webdiag.ru">support@webdiag.ru</a>.</p>
        </article>
      </section>
    </main>
  );
}
