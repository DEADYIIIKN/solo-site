"use client";

import { useViewportLayout } from "@/shared/lib/use-viewport-layout";
import { CaseModalVideoBlock } from "@/widgets/cases/ui/case-modal-video-block";
import { LeadFormFields } from "@/widgets/lead-form/ui/lead-form-fields";

export function TrsMotorsMedia({ poster, video }: { poster: string; video?: string }) {
  const layout = useViewportLayout();
  const mobile = layout === "360" || layout === "480";
  return (
    <CaseModalVideoBlock
      className="case-article-media"
      imageSizes="(max-width: 639px) calc(100vw - 48px), (max-width: 1224px) calc(100vw - 64px), 1160px"
      modalOpen
      playSize={mobile ? 40 : 60}
      posterSrc={poster}
      unoptimizedPoster
      videoLabel="Рекламный ролик TRS Motors"
      videoUrl={video}
    />
  );
}

export function TrsMotorsForm() {
  const layout = useViewportLayout();
  const mobile = layout === "360" || layout === "480";
  return (
    <section aria-labelledby="case-form-title" className="case-article-form" id="case-form">
      <h2 id="case-form-title"><b>обсудим </b><i>ваш</i>{" "}<b>ролик</b></h2>
      <div className="case-article-form-fields">
        <LeadFormFields
          contactLayout={mobile ? "pill" : "radio"}
          density={mobile ? "below1024" : "1440"}
          embedInCard
          messagePlaceholder="Что нужно снять и где выйдет ролик? Если есть дата запуска, укажите её."
          source="case-trs-motors"
        />
      </div>
    </section>
  );
}
