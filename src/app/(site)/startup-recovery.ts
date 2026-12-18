import { serviceSummaries } from "./service-summaries";

// A failed initial script can prevent React itself from mounting the boundary.
// Only handle same-origin Next scripts for the initial document, before hydration.
export function startupRecovery(showServices: boolean) {
  const data = JSON.stringify(serviceSummaries).replace(/</g, "\\u003c");
  return `(() => {
    const services = ${data};
    const path = location.pathname;
    const home = path === "/" && ${showServices};
    const service = services[path];
    if (!home && !service) return;
    let failed = false;
    function capture(event) {
      const script = event.target;
      if (!(script instanceof HTMLScriptElement) || !script.src) return;
      const url = new URL(script.src);
      if (url.origin === location.origin && url.pathname.startsWith("/_next/static/chunks/")) failed = true;
    }
    window.addEventListener("error", capture, true);
    window.addEventListener("load", () => {
      window.removeEventListener("error", capture, true);
      if (!failed) return;
      setTimeout(() => {
        if (location.pathname !== path || document.querySelector("[data-chunk-recovery], [data-site-ready]")) return;
        const main = document.createElement("main");
        main.dataset.chunkRecovery = "bootstrap";
        main.className = "app-main overflow-x-clip";
        function add(parent, tag, text, href) {
          const el = document.createElement(tag);
          if (text) el.textContent = text;
          if (href) { el.href = href; el.className = "home-service-link"; }
          parent.append(el);
          return el;
        }
        const content = add(main, home ? "section" : "article");
        content.className = "mx-auto max-w-[1160px] px-6 py-12 space-y-6 break-words";
        if (home) {
          content.id = "services-section";
          add(content, "h2", "Услуги").className = "text-2xl font-bold";
          for (const [href, item] of Object.entries(services)) {
            add(add(content, "h3"), "a", item.italic + " " + item.title, href);
            add(content, "p", item.description);
          }
        } else {
          content.dataset.serviceSummary = "";
          add(content, "a", "СОЛО · Все услуги", "/#services-section");
          add(content, "h1", service.italic + " " + service.title).className = "text-3xl font-bold";
          add(content, "p", service.description);
          const list = add(content, "ul");
          service.points.forEach(point => add(list, "li", point));
          add(add(content, "p"), "a", service.phone, service.tel);
          add(add(content, "p"), "a", service.email, "mailto:" + service.email);
        }
        document.body.replaceChildren(main);
      }, 1200);
    }, {once:true});
  })();`;
}
