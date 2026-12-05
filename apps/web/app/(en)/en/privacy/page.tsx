import type { Metadata } from "next";
import { pageMetadata } from "../../../../src/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata({
  locale: "en",
  title: "Privacy policy",
  description: "WebDiag privacy policy: accounts, website audits, AI, payments, Google API data and privacy rights.",
  canonical: "/en/privacy",
  ruPath: "/privacy",
  enPath: "/en/privacy",
});

export default function Page() {
  return (
    <main className="shell page-main wd-internal-page wd-legal-page">
      <header className="page-heading wd-internal-hero wd-internal-hero-split" data-hero="privacy">
        <div className="wd-internal-hero-copy">
        <span className="eyebrow">WebDiag</span>
        <h1>Privacy policy</h1>
        <p>
          How WebDiag processes data on webdiag.ru and app.webdiag.ru. Updated 5 December 2026.
        </p>
              </div>
        <div className="wd-internal-hero-visual" aria-hidden="true">
          <img src="/design/hero/privacy.webp" alt="" width="1600" height="1000" fetchPriority="high" decoding="async" />
        </div>
      </header>
      <section className="wd-internal-grid wd-legal-grid" aria-label="Privacy policy sections">
        <article>
          <h2>1. Controller and scope</h2>
          <p>The personal data controller is Федорович Роман Олегович (Roman Olegovich Fedorovich), an individual operating WebDiag. Contact: <a href="mailto:support@webdiag.ru">support@webdiag.ru</a>.</p>
          <p>This policy covers visitors, account holders and people contacting support. WebDiag provides technical website diagnostics, SEO audits, monitoring, reporting and supporting tools. The <a href="/en/terms">Terms of Service</a> describe the service rules. External websites apply their own policies.</p>
        </article>
        <article>
          <h2>2. Data processed</h2>
          <p>Account data includes your name, email, account identifier, cryptographic password hash, sessions and access-verification records. Yandex provides its user identifier and email; WebDiag does not receive your Yandex password.</p>
          <p>Service data includes URLs, project names, check parameters and results, audit, monitoring, report and AI-job history, submitted text and server uploads. Payment records include invoices, products, amounts, currencies, payment status, plan periods and credit transactions.</p>
          <p>Support processes your name, email, subject and message. Infrastructure operation and abuse prevention may involve IP addresses, request timestamps, browser details, request URLs and technical error information.</p>
        </article>
        <article>
          <h2>3. Purposes and grounds</h2>
          <p>Data supports registration, sign-in and access recovery, requested checks, saved projects and results, payment processing, plans and credits, service emails, support and abuse prevention.</p>
          <p>Processing relies on providing the service you request and contractual obligations, consent where required, or applicable legal duties. Each operation needs an appropriate basis; reading this policy and accepting the terms do not replace separate consent where required. Without required data, registration, payment or a selected check may be unavailable. Account-free tools remain available without registration.</p>
        </article>
        <article>
          <h2>4. Tools, AI and shared reports</h2>
          <p>Some tools run in your browser; network tools contact WebDiag servers and external sources. Server image conversion receives the uploaded file. Each tool describes its processing mode.</p>
          <p>AI jobs send submitted text, necessary diagnostic evidence and prepared images to the selected model provider. The current configuration uses Qwen 3.8 27B on Cloudflare Workers AI for text jobs and alt text, and FLUX.2 klein 4B on the same service for image generation and editing. Cloudflare receives the prompt and necessary source data; results are stored in WebDiag&apos;s private storage. An abuse-prevention identifier is pseudonymous and does not make submitted content anonymous. An alternative deployment configuration can use Vercel AI Gateway and OpenAI without mandatory Zero Data Retention; providers do not switch automatically. External services process data under their policies; WebDiag does not guarantee absence of provider retention. See <a href="https://developers.cloudflare.com/workers-ai/platform/data-usage/">Cloudflare Workers AI</a>, <a href="https://vercel.com/docs/ai-gateway/security-and-compliance/zdr">Vercel AI Gateway</a> and <a href="https://platform.openai.com/docs/guides/your-data">OpenAI</a>.</p>
          <p>Do not submit passwords, API keys, payment credentials, sensitive personal data or third-party data without an appropriate basis. You must have permission to check a website and submit its contents. A public report link you create is accessible to its recipients; revoking it does not erase copies already made.</p>
        </article>
        <article>
          <h2>5. Recipients and external services</h2>
          <p>The controller and necessary infrastructure providers receive data required for selected functions: Yandex for sign-in, Lava.top for invoices and payments, Resend for service emails, Nevtan for support mail, and Cloudflare Workers AI, Vercel AI Gateway and the model provider for AI jobs. Network checks use relevant sources, including DNS, RDAP and Google PageSpeed Insights.</p>
          <p>Payment credentials are entered with the payment provider; WebDiag does not request or store card numbers or CVC. Selling personal data or disclosing it to advertisers is not a processing purpose.</p>
          <p>Some providers process data outside your country. Resend mail is configured in Ireland (eu-west-1); AI routing depends on the model provider. Transfers and storage must meet applicable requirements, including localization and cross-border transfer rules where relevant. This policy does not claim all data stays in one country.</p>
        </article>
        <article id="privacy-google">
          <h2>6. Google APIs and Google data</h2>
          <p>The current public WebDiag service does not request Google user OAuth permissions or access a visitor’s Google profile, Gmail, Drive, contacts, Search Console or Google Ads account. Google sign-in is not offered. The active and planned integrations are described separately below.</p>
          <h3>Google User Data</h3>
          <p>The planned Google Ads API integration requires the OAuth 2.0 scope <code>https://www.googleapis.com/auth/adwords</code> to authorize Keyword Planning requests using the operator’s authorized advertising account. The scope enables broader Google Ads API access than keyword research alone; WebDiag does not intend to use it to modify advertising campaigns, bids or budgets. It is not intended for visitor sign-in or collection of visitors’ account data. The public integration has not launched.</p>
          <h3>Google PageSpeed Insights</h3>
          <p>For performance diagnostics, WebDiag may send the analyzed page URL to Google and receive metrics and recommendations. This check does not require connecting a personal Google Account. Diagnostic metrics may be saved with an audit and displayed in reports according to access settings. Do not submit URLs containing passwords, tokens or private parameters.</p>
          <p>For a PageSpeed Insights request, our server sends the target URL, mobile/desktop strategy, Lighthouse categories and WebDiag’s server API key. Google returns a diagnostic response, including available metrics, audit findings and recommendations. The request does not send the user’s password, payment data or OAuth token. URLs may contain query parameters; submit only public URLs without secrets. Check results may be saved in history and reports when the selected feature supports this, subject to section 8 and the report’s sharing settings.</p>
          <h3>Google Ads API — planned keyword research</h3>
          <p>The operator intends to request Keyword Planning access for internal search keyword research supporting WebDiag development and the operator’s own SEO projects, subject to Google’s policies and permissions. The public WebDiag service does not currently offer Google Ads connections or account, campaign, bid or budget management. Integration will not be enabled before the required approvals and permitted-use checks.</p>
          <p>Intended inputs include search phrases, language, location and period settings, and necessary authorized technical identifiers. Responses may include keyword ideas and aggregated historical metrics. WebDiag account data, passwords, payment details and private user materials are not intended for transmission to Google Ads API. Actual data fields and operations must be confirmed before launch.</p>
          <p>The planned Google Ads API access concerns the operator’s authorized resources, not visitors’ accounts. GenerateKeywordIdeas and GenerateKeywordHistoricalMetrics are intended to retrieve keyword suggestions and aggregated historical metrics if Google grants the relevant access. Requests may include seed keywords, language, geography, search network, permitted period settings and an authorized advertising account identifier. The operator’s OAuth credentials would be used solely for server-side request authorization. Minimum scope, actual data fields, retention and permitted use must be checked before launch. This integration does not currently process visitors’ Google data.</p>
          <h3>Limited Use and onward transfers</h3>
          <p>Google Ads API data and user-authorized Google data are used only for disclosed and permitted purposes. They are not sold, shared with advertisers for their own purposes, used for personalized advertising, sent to external AI providers or used to train or improve generalized AI/ML models. These restrictions apply independently of the AI-tool disclosures in section 4.</p>
          <p>WebDiag’s use and transfer of information received from Google APIs to any other app will adhere to the <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including the Limited Use requirements. The <a href="https://developers.google.com/terms">Google APIs Terms of Service</a>, <a href="https://developers.google.com/google-ads/api/docs/api-policy/terms">Google Ads API Terms</a> and <a href="https://policies.google.com/privacy">Google Privacy Policy</a> also apply.</p>
          <p>WebDiag does not use Google APIs to create or process AI-generated non-consensual intimate imagery (AI NCII). The Terms of Service prohibit using AI tools for such content. Google integrations for website diagnostics and planned keyword research are separate from image-generation features.</p>
          <h3>Storage, revocation and deletion</h3>
          <p>WebDiag does not currently store visitors’ Google OAuth tokens. Retention of saved PageSpeed Insights results depends on the need to provide audit history and reports; no fixed automatic deletion period for these results has been established. Send data deletion requests to support@webdiag.ru. For the future Google Ads API integration, data and credentials must not be retained beyond what is necessary for the permitted purpose; specific retention, deletion and backup procedures must be established and verified before launch. Revoking permission stops newly authorized requests but does not automatically erase previously saved results.</p>
          <p>Before enabling integration, access must be restricted, credentials securely stored server-side and tokens excluded from logs. Data must be retained only as necessary for the permitted purpose, subject to Google rules and applicable law. User-authorized Google access can be revoked at <a href="https://myaccount.google.com/connections">Google Account connections</a>; administrator-granted permissions must be removed at the relevant resource. Revocation does not automatically delete previously stored data. Send deletion requests to <a href="mailto:support@webdiag.ru">support@webdiag.ru</a>.</p>
        </article>
        <article>
          <h2>7. Cookies and browser settings</h2>
          <p>WebDiag uses a session cookie for sign-in and short-lived OAuth security cookies. Interface settings such as the theme may use browser local storage. You can remove this data in browser settings; sign-in or preferences may reset. The current version does not integrate separate advertising trackers or third-party website analytics counters.</p>
        </article>
        <article>
          <h2>8. Processing, retention and protection</h2>
          <p>Operations include collection, recording, storage, use, necessary transfers, correction, access restriction and deletion. Core operations are automated; support and privacy requests may be handled manually.</p>
          <p>Account data and saved results are used while needed to provide the service. Sessions expire; account-ownership verification records are valid for up to ten minutes. Payments, correspondence, technical logs and backups may be retained longer for obligations, security or applicable legal requirements. Session expiry does not itself delete an account or its history.</p>
          <p>When processing grounds cease, data must be deleted or anonymized, subject to applicable retention duties and backup handling. Controls include HTTPS for public connections, password hashing, access restrictions, session revocation and limits on service requests; they do not eliminate every risk.</p>
        </article>
        <article>
          <h2>9. Your rights and requests</h2>
          <p>You may request processing information, access, correction, restriction or account and data deletion where grounds exist, and withdraw consent for consent-based operations. Other lawful processing grounds may remain.</p>
          <p>Write to <a href="mailto:support@webdiag.ru">support@webdiag.ru</a>, preferably from your account email, and describe the request. Account ownership or clarification may be required to protect your data. Do not send passwords, sign-in codes or passport copies without a separate justified request. Applicable legal deadlines govern responses; you may also contact the competent authority or a court.</p>
        </article>
        <article>
          <h2>10. Updates</h2>
          <p>This page contains the current version. Changes to purposes, data categories or recipients require an updated policy and, where necessary, notification or renewed consent. The revision date appears at the top.</p>
        </article>
      </section>
      <section className="wd-internal-note">
        <strong>Privacy contact</strong>
        <p>Send privacy requests to <a href="mailto:support@webdiag.ru">support@webdiag.ru</a>.</p>
      </section>
    </main>
  );
}
