"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useRef, useState } from "react";

import { useViewportLayout } from "@/shared/lib/use-viewport-layout";
import { DarkSurfaceGrid } from "@/shared/ui/dark-surface-grid";
import {
  casesAdCards1440,
  casesVerticalCards1440,
  type CasesAdCard,
  type CasesVerticalCard,
} from "@/widgets/cases/model/cases.data";
import { ModalPlayOverlay } from "@/widgets/cases/ui/case-modal-video-block";
import { CasesAdDetailModal } from "@/widgets/cases/ui/cases-ad-detail-modal";
import { CasesVerticalDetailModal } from "@/widgets/cases/ui/cases-vertical-detail-modal";
import { FirstScreenCta } from "@/widgets/first-screen/ui/first-screen-cta";
import { FooterSection } from "@/widgets/footer";
import { LeadFormFields } from "@/widgets/lead-form/ui/lead-form-fields";

import { ServiceHeader } from "./service-header";
import { trsMotorsPath } from "./trs-motors-path";
import "./service-page.css";

import { copy } from "./service-copy";

export function ServicePage({
  kind,
  verticalCards = casesVerticalCards1440,
  adCards = casesAdCards1440,
  tgChannelUrl,
  featuredCase,
}: {
  verticalCards?: readonly CasesVerticalCard[];
  adCards?: readonly CasesAdCard[];
  kind: keyof typeof copy;
  tgChannelUrl: string;
  featuredCase?: CasesAdCard;
}) {
  const content = copy[kind];
  const vertical = kind === "vertical";
  const carousel = useRef<HTMLDivElement>(null);
  const [carouselBounds, setCarouselBounds] = useState({ start: true, end: false });
  const [selectedVertical, setSelectedVertical] = useState<CasesVerticalCard | null>(null);
  const [selectedAd, setSelectedAd] = useState<CasesAdCard | null>(null);
  const layout = useViewportLayout() || "1440";
  const mobile = layout === "360" || layout === "480";
  const cards = vertical ? verticalCards : featuredCase
    ? [featuredCase, ...adCards.filter(card => card.id !== featuredCase.id && !card.isTrsFeatured)]
    : adCards;

  const scrollCases = (direction: number) => {
    const rail = carousel.current;
    const first = rail?.firstElementChild;
    if (!rail || !first) return;

    const gap = Number.parseFloat(getComputedStyle(rail).columnGap);
    rail.scrollBy({ left: direction * (first.clientWidth + gap), behavior: "smooth" });
  };

  return (
    <main className="service-page" data-service={kind}>
      <section className="service-hero">
        <DarkSurfaceGrid />
        <ServiceHeader formId="service-form" />

        <div className="service-container service-hero-inner">
          <h1><i>{content.heroItalic}</i><br /><b>{content.heroBold[0]}<br />{content.heroBold[1]}</b></h1>
          <p>{content.heroDescription}</p>
          <div className="service-hero-cta">
            <FirstScreenCta
              defaultMode="composed"
              onClick={() => document.getElementById("service-form")?.scrollIntoView()}
              sizeClass="h-full w-full"
            />
          </div>
          <span className="service-russia">Работаем по всей России</span>
          <img alt="" className="service-hero-image" src={content.heroImage} />
        </div>
      </section>

      <section className="service-offer">
        <div className="service-container service-offer-grid">
          <span className="service-eyebrow">услуги</span>
          <div className={`service-offer-card ${kind}`}>
            <div className="service-offer-header">
              <h2><i>{content.titleItalic}</i>{" "}<b>{content.titleBold[0]}<span>{content.titleBold[1]}</span></b></h2>
              <p className="service-offer-description">{content.description}</p>
              <p className="service-offer-description-mobile">{content.mobileDescription}</p>
              {vertical && <p className="service-package">Пакет <b>от 10 видео в месяц</b></p>}
              <a className="service-button" href="#service-form">бесплатная консультация</a>
            </div>
            <div className="service-points">
              {content.points.map(([lead, firstLine, ...lines], index) => (
                <div key={index}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p><b>{lead}</b> {firstLine}{lines.map(line => <span className="service-point-line" key={line}>{line}</span>)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="service-cases">
        <DarkSurfaceGrid />
        <div className="service-container service-cases-heading">
          <span className="service-eyebrow">кейсы</span>
          <h2><i>{vertical ? "Вертикальный" : "Рекламные"}</i> <b>{vertical ? "контент" : "кейсы"}</b></h2>
          <div className="service-arrows">
            <button aria-label="Предыдущие кейсы" disabled={carouselBounds.start} onClick={() => scrollCases(-1)} type="button">←</button>
            <button aria-label="Следующие кейсы" disabled={carouselBounds.end} onClick={() => scrollCases(1)} type="button">→</button>
          </div>
        </div>
        <div
          className={`service-carousel ${kind}`}
          onScroll={({ currentTarget: rail }) => setCarouselBounds({
            start: rail.scrollLeft < 1,
            end: rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 1,
          })}
          ref={carousel}
        >
          {cards.map(card => {
            const title = "title" in card ? card.title.replace(" & ", "\n& ") : card.titleLines.join("\n");
            const playable = Boolean(card.detailVideoUrl?.trim());
            if (!vertical && card.id === casesAdCards1440[0].id && "title" in card) {
              return (
                <div className="service-case service-case-featured" key={card.id}>
                  <img alt="" loading="lazy" src={card.image} />
                  <Link aria-label="Смотреть кейс TRS Motors" className="service-case-main-link" href={trsMotorsPath}>
                    <span className="service-case-link-label" aria-hidden>
                      <span className="service-case-link-wide">смотреть </span>кейс ↗
                    </span>
                    <span className="service-case-title">{title.toUpperCase()}</span>
                    <span className="service-case-credits">{card.credits.join("\n")}</span>
                  </Link>
                  {playable && (
                    <button aria-label="Смотреть ролик TRS Motors" className="service-case-watch" onClick={() => setSelectedAd(card)} type="button">
                      <img alt="" src="/assets/figma/7255-play-button/subtract.svg" />
                    </button>
                  )}
                </div>
              );
            }
            return (
              <button
                aria-label={`${playable ? "Смотреть ролик" : "Открыть кейс"} ${title.replaceAll("\n", " ")}`}
                className="service-case"
                key={card.id}
                onClick={() => "title" in card ? setSelectedAd(card) : setSelectedVertical(card)}
                type="button"
              >
                <img alt="" loading="lazy" src={card.image} />
                <span className="service-case-title">{title.toUpperCase()}</span>
                {playable && <span aria-hidden className="service-play">{vertical ? "▶" : <ModalPlayOverlay sizePx={25} />}</span>}
                <span className="service-case-credits">{card.credits.join("\n")}</span>
              </button>
            );
          })}
        </div>
      </section>

      {!vertical && (
        <section aria-labelledby="service-estimate-title" className="service-estimate">
          <div className="service-container service-estimate-card">
            <div className="service-estimate-copy">
              <h2 id="service-estimate-title"><i>Стоимость</i><br /><b>рекламного ролика</b></h2>
              <p>Смету готовим по брифу. Бюджет зависит от сценария, количества съёмочных смен и объёма постпродакшна. В смете указываем состав работ и какие версии ролика вы получите.</p>
            </div>
            <a className="service-button service-estimate-button" href="#service-form">Запросить смету</a>
          </div>
        </section>
      )}

      <section className="service-contact" id="service-form">
        <div className="service-container service-contact-grid">
          <div className="service-contact-copy">
            <h2><b>давайте </b><i>обсудим</i><br /><b>ваш проект</b></h2>
            <div className="service-mobile-form-intro">
              <h3>Расскажите о задаче</h3>
              <p>{content.formDescription}</p>
            </div>
            <p className="service-contact-intro">На первом созвоне</p>
            <div className="service-bullets">
              {content.bullets.map((bullet, index) => (
                <div key={index}><span>{String(index + 1).padStart(2, "0")}</span><p>{bullet}</p></div>
              ))}
            </div>
          </div>
          <div className="service-form-card">
            <h3>Расскажите о задаче</h3>
            <p>{content.formDescription}</p>
            <LeadFormFields
              contactLayout={mobile ? "pill" : "radio"}
              density={mobile ? "below1024" : "1440"}
              embedInCard
              messagePlaceholder={content.placeholder}
              source={`service-${kind}`}
            />
          </div>
        </div>
      </section>

      <FooterSection showNews={false} showSecrets={false} tgChannelUrl={tgChannelUrl} />
      <CasesVerticalDetailModal playOnOpen card={selectedVertical} layout={layout} onClose={() => setSelectedVertical(null)} open={!!selectedVertical} />
      <CasesAdDetailModal playOnOpen card={selectedAd} layout={layout} onClose={() => setSelectedAd(null)} open={!!selectedAd} />
    </main>
  );
}
