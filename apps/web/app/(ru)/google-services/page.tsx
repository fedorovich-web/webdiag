import type { Metadata } from "next";
import { GoogleServicesPage } from "../../../src/features/about/google-services-page";
import { pageMetadata } from "../../../src/lib/seo";

export const dynamic = "force-dynamic";
export const metadata: Metadata = pageMetadata({
  locale: "ru",
  title: "WebDiag — диагностика сайтов и сервисы Google",
  description: "Назначение WebDiag, Google API, использование данных и юридические документы.",
  canonical: "/google-services",
  ruPath: "/google-services",
  enPath: "/en/google-services",
});

export default function Page() {
  return <GoogleServicesPage locale="ru" />;
}
