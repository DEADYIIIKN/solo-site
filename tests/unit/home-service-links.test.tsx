import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { ServicesSection } from "@/widgets/services/ui/services-section";

const viewport = vi.hoisted(() => ({ width: null as string | null }));
vi.mock("@/shared/lib/use-viewport-layout", () => ({ useViewportLayout: () => viewport.width }));

it.each([null, "360", "480", "768", "1024", "1440"])("renders both native links in one section at %s", width => {
  viewport.width = width;
  const root = document.createElement("div");
  root.innerHTML = renderToStaticMarkup(<ServicesSection />);
  expect(root.querySelectorAll("#services-section")).toHaveLength(1);
  for (const slug of ["vertical-video", "reklamnye-roliki"]) {
    expect(root.querySelector(`#services-section a[href="/services/${slug}"]`)).toBeTruthy();
  }
});
