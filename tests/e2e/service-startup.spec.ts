import { expect, test } from "@playwright/test";

// Set QA_SERVICE_CHUNK to the shared next/image pathname from THIS build's
// home and service manifests, excluding layout dependencies. Hashes change.
const chunk = process.env.QA_SERVICE_CHUNK;
for (const width of [360, 1440]) {
  for (const failed of [false, true]) {
    for (const slug of ["vertical-video", "reklamnye-roliki"]) {
      for (const input of ["click", "Enter"]) {
        test(`home → ${slug} ${width} ${input} ${failed ? "503" : "normal"}`, async ({ page, baseURL }) => {
          test.skip(failed && !chunk, "Set QA_SERVICE_CHUNK for the matching isolated build");
          if (!baseURL || !["localhost", "127.0.0.1"].includes(new URL(baseURL).hostname)) {
            throw new Error("Local build required");
          }
          const origin = new URL(baseURL).origin;
          const path = "/services/" + slug;
          let failures = 0;
          await page.setViewportSize({ width, height: width === 360 ? 800 : 900 });
          await page.route("**/*", route => {
            const url = new URL(route.request().url());
            if (url.origin !== origin) return route.abort();
            if (failed && url.pathname === chunk) {
              failures++;
              return route.fulfill({ status: 503, body: "QA chunk unavailable" });
            }
            return route.continue();
          });
          await page.goto("/", { waitUntil: "domcontentloaded" });
          const overlay = page.locator("#site-load-overlay");
          await expect(overlay).toBeHidden({ timeout: 12000 });
          if (failed) {
            await expect.poll(() => failures).toBeGreaterThan(0);
            await expect(page.locator("main[data-chunk-recovery] > #services-section")).toBeVisible();
          } else {
            await expect(page.locator("#first-screen-section")).toBeVisible();
          }
          await expect(page.locator('nav[aria-label="Страницы услуг"]')).toHaveCount(0);
          const link = page.locator(`a.home-service-link[href="${path}"]:visible`).first();
          await link.scrollIntoViewIfNeeded();
          const previous = failures;
          if (input === "click") await link.click();
          else {
            await link.focus();
            await expect(link).toBeFocused();
            await page.keyboard.press("Enter");
          }
          await expect(page).toHaveURL(origin + path);
          await expect(overlay).toBeHidden({ timeout: 12000 });
          const root = page.locator(failed ? "[data-service-summary]" : "main.service-page");
          await expect(root).toBeVisible();
          await expect(root.locator("h1")).toContainText(slug === "vertical-video" ? /вертикальн/i : /рекламн/i);
          await expect(root.locator("p").first()).toBeVisible();
          if (failed) {
            expect(failures).toBeGreaterThan(previous);
            await expect(root.locator("li")).toHaveCount(5);
            await expect(root.locator('a[href^="tel:"]')).toBeVisible();
            await expect(root.locator('a[href^="mailto:"]')).toBeVisible();
          } else {
            await expect(root.locator(".service-carousel .service-case").first()).toBeAttached();
            await expect(root.locator("#service-form")).toBeVisible();
            await expect(overlay).toHaveCount(0);
          }
          await expect(page.getByText(/Application error/i)).toHaveCount(0);
          expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
        });
      }
    }
  }
}

for (const width of [360, 1440]) {
  for (const slug of ["vertical-video", "reklamnye-roliki"]) {
    test(`service video starts from its card ${slug} ${width}`, async ({ page, baseURL }) => {
      if (!baseURL || !["localhost", "127.0.0.1"].includes(new URL(baseURL).hostname)) {
        throw new Error("Local build required");
      }
      const origin = new URL(baseURL).origin;
      await page.route("**/*", route => new URL(route.request().url()).origin === origin
        ? route.continue() : route.abort());
      await page.setViewportSize({ width, height: 850 });
      await page.addInitScript(() => document.addEventListener("playing", event => {
        if (event.target instanceof HTMLVideoElement) event.target.dataset.played = "yes";
      }, true));
      await page.goto("/services/" + slug);
      await expect(page.locator("#site-load-overlay")).toHaveCount(0, { timeout: 12000 });
      const cards = page.locator(".service-case");
      await expect(cards.first()).toBeVisible();
      const playable = cards.filter({ has: page.locator(".service-play") });
      test.skip(slug === "vertical-video" && await playable.count() === 0, "Requires a local CMS case with detailVideoUrl");
      await expect(playable.first()).toBeVisible();
      await playable.first().click();
      const video = page.locator('[role="dialog"] video');
      await expect.poll(() => video.evaluate((v: HTMLVideoElement) =>
        v.error ? v.error.message : v.readyState >= 1 ? "ready" : "loading")).toBe("ready");
      const play = page.getByRole("dialog").getByRole("button", { name: "Воспроизвести видео" });
      if (await video.getAttribute("data-played") !== "yes" && await play.isVisible()) await play.click();
      await expect(video).toHaveAttribute("data-played", "yes");
      const start = await video.evaluate((el: HTMLVideoElement) => el.currentTime);
      await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeGreaterThan(start);
      await page.keyboard.press("Escape");
      await expect(video).toHaveCount(0);
    });
  }
}

for (const width of [360, 1440]) {
  test(`TRS article and video from advertising ${width}`, async ({ page, baseURL }) => {
    if (!baseURL || !["localhost", "127.0.0.1"].includes(new URL(baseURL).hostname)) throw Error("Local build required");
    const origin = new URL(baseURL).origin;
    await page.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
    await page.setViewportSize({ width, height: 850 });
    await page.goto("/services/reklamnye-roliki");
    await expect(page.locator("#site-load-overlay")).toHaveCount(0, { timeout: 12000 });
    await page.getByRole("button", { name: "Смотреть ролик TRS Motors" }).click();
    const modalVideo = page.locator('[role="dialog"] video');
    await expect.poll(() => modalVideo.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0);
    await page.keyboard.press("Escape");
    await expect(modalVideo).toHaveCount(0);
    await page.getByRole("link", { name: "Смотреть кейс TRS Motors" }).click();
    await expect(page).toHaveURL(origin + "/cases/trs-motors");
    await expect(page.locator("article h1")).toContainText("TRS Motors");
    await expect(page.locator("#case-form")).toBeVisible();
    const video = page.locator("article video");
    await expect(video).toHaveAttribute("src", "/assets/video/trs-motors-1080p.mp4");
    await page.locator("article").getByRole("button", { name: "Воспроизвести видео" }).click();
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}
