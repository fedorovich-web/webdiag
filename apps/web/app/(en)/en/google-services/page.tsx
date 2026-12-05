import type { Metadata } from "next";
import { GoogleServicesPage } from "../../../../src/features/about/google-services-page";
import { pageMetadata } from "../../../../src/lib/seo";

export const dynamic = "force-dynamic";
export const metadata: Metadata = pageMetadata({
  locale: "en",
  title: "WebDiag — website diagnostics and Google services",
  description: "WebDiag product purpose, Google API integrations, data use and legal documents.",
  canonical: "/en/google-services",
  ruPath: "/google-services",
  enPath: "/en/google-services",
});

export default function Page() {
  return <GoogleServicesPage locale="en" />;
}
