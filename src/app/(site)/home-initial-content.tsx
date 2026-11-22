import { businessGoalsContent } from "@/widgets/business-goals/model/business-goals.data";
import type { CasesAdCard, CasesVerticalCard } from "@/widgets/cases/model/cases.data";
import { firstScreenContent } from "@/widgets/first-screen/model/first-screen.data";
import { services1440Copy } from "@/widgets/services/model/services.data";
import { teamSectionContent } from "@/widgets/team/model/team.data";

type HomeInitialContentProps = {
  adCards: readonly CasesAdCard[];
  verticalCards: readonly CasesVerticalCard[];
  showCases: boolean;
  showServices: boolean;
};

export function HomeInitialContent({ adCards, verticalCards, showCases, showServices }: HomeInitialContentProps) {
  const hero = firstScreenContent;
  const { vertical, commercial } = services1440Copy;
  const { lead, accent, tail } = teamSectionContent.headline;

  return (
    <>
      <header className="bg-[#0d0300] text-white">
        <div className="mx-auto max-w-[1160px] px-6 py-12 sm:py-20">
          <nav aria-label="Основная навигация" className="flex flex-wrap gap-4 text-sm underline">
            <a href="/#what-we-do-section">об агентстве</a>
            {showCases && <a href="/#cases-section">кейсы</a>}
            {showServices && <a href="/#services-section">услуги</a>}
            <a href="/#footer-section">контакты</a>
          </nav>
          <h1 className="mt-12 text-4xl leading-none sm:text-6xl lg:text-7xl">
            <i>{hero.titleTop}</i>{" "}<strong>{hero.titleBottom}</strong>
          </h1>
          <p className="mt-6 max-w-lg">{hero.subtitle}</p>
          <p className="mt-6 font-semibold">{hero.geoLabel}</p>
        </div>
      </header>
      <section className="mx-auto max-w-[1160px] px-6 py-12" id="what-we-do-section">
        <h2 className="text-2xl font-bold">{businessGoalsContent.sectionTitle}</h2>
        <p className="mt-3">{lead}{accent}{tail}</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {businessGoalsContent.cards.map((card) => (
            <li key={card.id}>
              <h3 className="font-semibold">{card.titlePrimary} {card.titleAccent}{"titleSuffix" in card && ` ${card.titleSuffix}`}</h3>
              <p>{card.description}</p>
            </li>
          ))}
        </ul>
      </section>
      {showCases && (
        <section className="bg-[#0d0300] text-white" id="cases-section">
          <div className="mx-auto max-w-[1160px] px-6 py-12">
            <h2 className="text-2xl font-bold">кейсы</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="font-bold">Вертикальный контент</h3>
                <ul className="mt-2">{verticalCards.map((card) => <li key={card.id}>{card.titleLines.join(" ")}</li>)}</ul>
              </div>
              <div>
                <h3 className="font-bold">Рекламные кейсы</h3>
                <ul className="mt-2">{adCards.map((card) => <li key={card.id}>{card.title}</li>)}</ul>
              </div>
            </div>
          </div>
        </section>
      )}
      {showServices && (
        <section className="mx-auto max-w-[1160px] px-6 py-12" id="services-section">
          <h2 className="text-2xl font-bold">услуги</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-bold">{vertical.titleItalic}{vertical.titleBold}</h3>
              <p>{vertical.subtitle}</p>
            </div>
            <div>
              <h3 className="font-bold">{commercial.titleItalic}{commercial.titleBoldLine1}{commercial.titleBoldLine2}</h3>
              <p>{commercial.subtitle}</p>
            </div>
          </div>
        </section>
      )}
      <nav aria-label="Страницы услуг" className="mx-auto flex max-w-[1160px] flex-wrap gap-6 px-6 pb-8 underline">
        <a href="/services/vertical-video">Вертикальные видео</a>
        <a href="/services/reklamnye-roliki">Рекламные ролики</a>
      </nav>
      <footer className="bg-[#0d0300] text-white" id="footer-section">
        <div className="mx-auto max-w-[1160px] px-6 py-10">
          <h2 className="text-2xl font-bold">контакты</h2>
          <address className="mt-4 flex flex-wrap gap-x-6 gap-y-2 not-italic underline">
            <a href={`tel:${hero.phone.replace(/[^+\d]/g, "")}`}>{hero.phone}</a>
            <a href={`mailto:${hero.email}`}>{hero.email}</a>
            <a href="/privacy">Политика конфиденциальности</a>
          </address>
        </div>
      </footer>
    </>
  );
}
