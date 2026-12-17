import { serviceSummaries } from "@/app/(site)/service-summaries";
import { cleanup, render, screen } from "@testing-library/react";
import { lazy } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { ServiceStartupBoundary } from "@/app/(site)/service-startup-boundary";

const route = vi.hoisted(() => ({ path: "/" }));
vi.mock("next/navigation", () => ({ usePathname: () => route.path }));

afterEach(() => {
  cleanup();
  route.path = "/";
  vi.restoreAllMocks();
});

function failure(name = "ChunkLoadError"): never {
  throw Object.assign(new Error("Loading chunk 5302 failed"), { name });
}

for (const [path, title] of [
  ["/services/vertical-video", "Вертикальный видеоконтент для социальных сетей"],
  ["/services/reklamnye-roliki", "Рекламные ролики для брендов"],
] as const) {
  it(`recovers ${path} from a failed shared import during hydration`, async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    route.path = path;
    const Page = lazy(async () => failure());
    const container = document.body.appendChild(document.createElement("div"));
    container.innerHTML = "<main>SSR</main>";
    render(
      <ServiceStartupBoundary services={serviceSummaries}><Page /></ServiceStartupBoundary>,
      { container, hydrate: true },
    );
    expect(await screen.findByRole("heading", { level: 1, name: title })).toBeVisible();
    expect(screen.getAllByRole("listitem")).toHaveLength(5);
    expect(container.querySelector('a[href^="tel:"]')).toBeVisible();
    expect(container.querySelector('a[href^="mailto:"]')).toBeVisible();
    expect(container.querySelector("button, video, form")).toBeNull();
  });

  it(`leaves the working player untouched on ${path}`, () => {
    route.path = path;
    const { container } = render(
      <ServiceStartupBoundary services={serviceSummaries}>
        <main><video controls /></main>
      </ServiceStartupBoundary>,
    );
    expect(container.innerHTML).toBe('<main><video controls=""></video></main>');
  });
}

it("keeps both native home links on a rejected shared import", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  const Page = lazy(async () => failure());
  const container = document.body.appendChild(document.createElement("div"));
  container.innerHTML = "<main>SSR</main>";
  render(<ServiceStartupBoundary services={serviceSummaries}><Page /></ServiceStartupBoundary>,
    { container, hydrate: true });
  const links = await screen.findAllByRole("link");
  expect(links.map(link => link.getAttribute("href"))).toEqual([
    "/services/vertical-video", "/services/reklamnye-roliki",
  ]);
  expect(container.querySelectorAll("#services-section")).toHaveLength(1);
  expect(container.querySelector("nav")).toBeNull();
});
