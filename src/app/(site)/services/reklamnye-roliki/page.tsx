import type { Metadata } from "next";

import { getSiteSettings } from "@/shared/lib/get-site-settings";
import { getCasesForSite } from "@/widgets/cases/lib/get-cases-for-site";
import { ServicePage } from "@/widgets/service-page/service-page";

import { getTrsMotorsCard } from "@/widgets/service-page/trs-motors";

const title = "Производство рекламных роликов";
const description = "Сценарий, съёмка и монтаж рекламного ролика или серии для бренда. Подготовим версии для нужных площадок.";
const path = "/services/reklamnye-roliki";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path },
};

export default async function AdvertisingVideoPage() {
  const [settings, cases, featuredCase] = await Promise.all([getSiteSettings(), getCasesForSite(), getTrsMotorsCard()]);

  return (
    <ServicePage featuredCase={featuredCase} adCards={cases.adCards} kind="advertising" tgChannelUrl={settings.tgChannelUrl} />
  );
}
