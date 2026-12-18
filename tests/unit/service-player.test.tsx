import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ServicePage } from "@/widgets/service-page/service-page";
import { casesVerticalCards1440, casesAdCards1440 } from "@/widgets/cases/model/cases.data";
import { CaseModalVideoBlock } from "@/widgets/cases/ui/case-modal-video-block";

vi.mock("@/widgets/footer", () => ({ FooterSection: () => null }));
vi.mock("@/widgets/first-screen/ui/first-screen-cta", () => ({ FirstScreenCta: () => null }));
vi.mock("@/widgets/lead-form/ui/lead-form-fields", () => ({ LeadFormFields: () => null }));
const viewport = vi.hoisted(() => ({ width: "360" }));
vi.mock("@/shared/lib/use-viewport-layout", () => ({ useViewportLayout: () => viewport.width }));

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

for (const width of ["360", "1440"]) {
  for (const kind of ["advertising", "vertical"] as const) {
    it(`starts the selected CMS video once on ${kind} ${width}`, async () => {
      viewport.width = width;
      const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
      vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
      const detailVideoUrl = "/media/test.mp4";
      render(<ServicePage kind={kind} tgChannelUrl=""
        adCards={[{ ...casesAdCards1440[0], detailVideoUrl }, casesAdCards1440[2]]}
        verticalCards={[{ ...casesVerticalCards1440[0], detailVideoUrl }, casesVerticalCards1440[1]]} />);
      expect(screen.getByRole("button", { name: /^Открыть кейс/ }).querySelector(".service-play")).toBeNull();
      fireEvent.click(screen.getByRole("button", { name: /^Смотреть ролик/ }));
      await waitFor(() => expect(play).toHaveBeenCalledTimes(1));
      expect(document.querySelector("video")).toHaveAttribute("src", detailVideoUrl);
      fireEvent.keyDown(document, { key: "Escape" });
      await waitFor(() => expect(document.querySelector("video")).toBeNull());
    });
  }
}

it("preserves manual playback outside services and after a denied start", async () => {
  const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockRejectedValueOnce(new Error("denied")).mockResolvedValue();
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  const props = { posterSrc: "/poster.jpg", playSize: 40, imageSizes: "100vw", className: "", modalOpen: true };
  const { rerender } = render(<CaseModalVideoBlock {...props} videoUrl="/clip.mp4" />);
  expect(play).not.toHaveBeenCalled();
  rerender(<CaseModalVideoBlock {...props} playOnOpen videoUrl="/clip.mp4" />);
  fireEvent.click(await screen.findByRole("button", { name: "Воспроизвести видео" }));
  expect(play).toHaveBeenCalledTimes(2);
  rerender(<CaseModalVideoBlock {...props} playOnOpen videoUrl=" " />);
  expect(document.querySelector("video, button")).toBeNull();
});

it("keeps a single featured TRS article link and an independent play button alongside CMS cases", () => {
  const featuredCase = { ...casesAdCards1440[0], detailVideoUrl: "/assets/video/trs-motors-1080p.mp4" };
  render(<ServicePage kind="advertising" tgChannelUrl="" featuredCase={featuredCase}
    adCards={[{ ...featuredCase, id: "42", isTrsFeatured: true }, casesAdCards1440[2]]} />);
  const link = screen.getByRole("link", { name: "Смотреть кейс TRS Motors" });
  expect(link).toHaveAttribute("href", "/cases/trs-motors");
  expect(link.contains(screen.getByRole("button", { name: "Смотреть ролик TRS Motors" }))).toBe(false);
  expect(document.querySelectorAll(".service-case")).toHaveLength(2);
});
