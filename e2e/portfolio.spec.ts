import { expect, test } from '@playwright/test';

test('terminal allows keyboard exit and cycles completion', async ({
  page,
}) => {
  await page.goto('/en/');
  const input = page.getByRole('textbox', { name: 'Terminal command' });
  await input.fill('s');
  await input.press('Tab');
  await expect(input).toHaveValue('skills');
  await input.press('Tab');
  await expect(input).toHaveValue('status');
  await input.press('Shift+Tab');
  await expect(input).not.toBeFocused();
  await input.fill('help');
  await input.press('Tab');
  await expect(
    page.getByRole('button', { name: 'ENTER', exact: true }),
  ).toBeFocused();
});

test('selected knowledge follows language and filters', async ({ page }) => {
  await page.goto('/en/');
  await page.getByRole('button', { name: /^Networking:/ }).click();
  await page.getByRole('button', { name: 'Переключить на русский' }).click();
  await expect(page.locator('#system [aria-live]')).toContainText(
    'Маршрутизация',
  );
  await expect(page.locator('#system [aria-live]')).toContainText(
    'РАБОЧЕЕ ЗНАНИЕ',
  );
  await page.getByRole('button', { name: 'ИЗУЧАЮ', exact: true }).click();
  await expect(
    page.getByRole('button', { name: 'ИЗУЧАЮ', exact: true }),
  ).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#system [aria-live]')).not.toContainText(
    'Маршрутизация',
  );
});

for (const width of [320, 390, 430]) {
  test(`mobile stages stay within viewport at ${width}px`, async ({
    page,
  }, testInfo) => {
    await page.setViewportSize({ width, height: 780 });
    await page.goto('/ru/');
    for (const [id, count, attr] of [
      ['direction', 4, 'direction'],
      ['practice', 5, 'lab'],
    ] as const) {
      const section = page.locator(
        id === 'direction' ? '#direction > section' : '#practice',
      );
      for (const stage of [
        ...Array.from({ length: count }, (_, index) => index),
        1,
        0,
      ]) {
        await section.evaluate(
          (element, value) => {
            const sticky = [
              ...element.querySelectorAll<HTMLElement>('.sticky'),
            ].find((node) => node.offsetHeight > 0)!;
            window.scrollTo({
              top:
                window.scrollY +
                element.getBoundingClientRect().top +
                (element.clientHeight - sticky.clientHeight) * value,
              behavior: 'instant',
            });
          },
          stage / (count - 1),
        );
        const active = page.locator(`[data-${attr}-mobile-stage="${stage}"]`);
        await expect(active).toBeVisible();
        await expect
          .poll(async () =>
            active.evaluate((element) =>
              Math.round(Number(getComputedStyle(element).opacity) * 100),
            ),
          )
          .toBe(100);
        const box = await active.boundingBox();
        expect(box!.x).toBeGreaterThanOrEqual(0);
        expect(box!.x + box!.width).toBeLessThanOrEqual(width + 1);
        expect(box!.y).toBeGreaterThanOrEqual(70);
        expect(box!.y + box!.height).toBeLessThanOrEqual(780);
        if (id === 'practice' && stage === 2 && width === 390) {
          await page.screenshot({
            path: testInfo.outputPath('homelab-390.png'),
          });
        }
      }
    }
  });
}

test('short screens and reduced motion expose every stage for reading', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 500 });
  await page.goto('/ru/');
  await expect(page.locator('#practice .story-reading')).toBeVisible();
  await expect(page.locator('#practice .story-reading article')).toHaveCount(5);
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('#direction .story-reading')).toBeVisible();
  await expect(page.locator('[data-lab-mobile-sticky]')).not.toBeVisible();
});

test('desktop stories, mobile navigation and Contact remain accessible', async ({
  page,
}) => {
  await page.goto('/en/');
  const direction = page.locator('#direction > section');
  await direction.evaluate((element) =>
    window.scrollTo({
      top:
        window.scrollY +
        element.getBoundingClientRect().top +
        ((element.clientHeight - innerHeight) * 2) / 3,
      behavior: 'instant',
    }),
  );
  await expect(page.locator('[data-direction-stage="2"]')).toBeVisible();
  await page.setViewportSize({ width: 390, height: 780 });
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await page
    .locator('#mobile-navigation')
    .getByRole('button', { name: 'CONTACT', exact: true })
    .click();
  await expect(page.locator('#mobile-navigation')).not.toBeVisible();
  await expect(page.locator('#contact')).toHaveAttribute(
    'data-visible',
    'true',
  );
  await expect(page.locator('#contact h2')).toBeVisible();
  await expect(
    page.locator('#contact').getByRole('link', { name: /LinkedIn/ }),
  ).toHaveCount(0);
});

test('language HTML carries metadata without executing JavaScript', async ({
  request,
}) => {
  for (const lang of ['ru', 'en']) {
    const response = await request.get(`/${lang}/`);
    expect(response.ok()).toBeTruthy();
    const html = await response.text();
    expect(html).toContain(`<html lang="${lang}">`);
    expect(html).toContain(
      `href="https://alexey-devops-portfolio.vercel.app/${lang}/"`,
    );
    expect(html).toContain(
      lang === 'ru' ? 'Алексей — Junior' : 'Alexey — Junior',
    );
  }
});
