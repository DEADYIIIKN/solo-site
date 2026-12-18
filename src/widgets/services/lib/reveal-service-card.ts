import type { FocusEvent } from "react";

import { getServicesPinScrollRange } from "./use-services-pin-scroll-progress";

/** При обратном Tab вторая карточка может закрывать кнопку первой. */
export function revealServiceCard(event: FocusEvent<HTMLDivElement>) {
  const target = event.target;
  if (!target.matches(":focus-visible")) return;
  const root = event.currentTarget.closest<HTMLElement>("[data-services-pin-root]");
  if (!root) return;

  const { start, end } = getServicesPinScrollRange(root, window.innerWidth >= 1440 ? "1440" : "1024");
  const first = event.currentTarget.dataset.serviceCard === "vertical";
  const { top, bottom } = target.getBoundingClientRect();
  if (first ? window.scrollY > start || bottom > window.innerHeight : window.scrollY < end || top < 0) {
    window.scrollTo({ top: first ? start : end, behavior: "instant" });
  }
}
