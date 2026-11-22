import type { Metadata } from "next";
import { getSiteSettings } from "@/shared/lib/get-site-settings";
import { FooterSection } from "@/widgets/footer";
import { ServiceHeader } from "@/widgets/service-page/service-header";
import { getTrsMotorsCard } from "@/widgets/service-page/trs-motors";
import { trsMotorsPath } from "@/widgets/service-page/trs-motors-path";
import { TrsMotorsMedia, TrsMotorsForm } from "./trs-motors-interactive";
import "@/widgets/service-page/service-page.css";
import "./trs-motors.css";

const title = "Рекламные ролики для TRS Motors";
const description = "Кейс SOLO: четыре рекламных ролика для автосервиса TRS Motors по одной сюжетной концепции.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: trsMotorsPath },
  openGraph: { title, description, url: trsMotorsPath, type: "article" },
};

const sections = [
  {
    label: "задача",
    title: "Вызвать доверие к автосервису",
    description: "Для TRS Motors нужен был рекламный ролик о заботе и надёжности. Историю делали для широкой аудитории, в том числе семейных пар.",
  },
  {
    label: "замысел",
    title: "Забота в поступках механика",
    description: "По сюжету механик работает с машиной клиента и думает о близких. Он обращается с ней так же бережно, как с автомобилем своей семьи.",
  },
  {
    label: "производство",
    title: "Четыре ролика снимали параллельно",
    description: "У всех роликов была общая сюжетная концепция. Съёмки шли в ускоренном темпе.",
  },
  {
    label: "что сняли",
    title: "По ролику для каждой марки",
    description: "Серию адаптировали под четыре автомобиля: BMW, Dodge, Mercedes и Jeep.",
  },
];

export default async function TrsMotorsPage() {
  const [settings, card] = await Promise.all([getSiteSettings(), getTrsMotorsCard()]);

  return (
    <main className="case-article-page">
      <ServiceHeader formId="case-form" light />
      <article className="service-container case-article">
        <h1><strong>Рекламные ролики</strong><br /><i>для TRS Motors</i></h1>
        <TrsMotorsMedia poster={card.image} video={card.detailVideoUrl} />
        <div aria-label="Сводка проекта" className="case-article-summary">
          <div><b>4 ролика</b><p>единая сюжетная концепция</p></div>
          <div><b>BMW · Dodge · Mercedes · Jeep</b><p>версии для четырёх автомобилей</p></div>
        </div>
        <div className="case-article-sections">
          {sections.map((section) => (
            <section className="case-article-row" key={section.label}>
              <span>{section.label}</span>
              <div>
                <h2>{section.title}</h2>
                <p>{section.description}</p>
              </div>
            </section>
          ))}
        </div>
        <TrsMotorsForm />
      </article>
      <FooterSection showNews={false} showSecrets={false} tgChannelUrl={settings.tgChannelUrl} />
    </main>
  );
}
