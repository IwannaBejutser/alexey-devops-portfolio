import { expect, test } from '@playwright/test';

test('saved Russian survives anchors, reload and language history', async ({
  page,
}) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('alexey-lang', 'ru'));
  await page.goto('/?source=portfolio');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await page.locator('#hero a[href="#resume"]').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await expect(page).toHaveURL(/\/ru\/\?source=portfolio#resume$/);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await page.getByRole('button', { name: 'Switch to English' }).click();
  await expect(page).toHaveURL(/\/en\/\?source=portfolio#resume$/);
  await page.goBack();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await page.goBack();
  await expect(page).toHaveURL(/\/ru\/\?source=portfolio$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await page.goForward();
  await expect(page).toHaveURL(/#resume$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await page.goForward();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('header navigation records anchors in browser history', async ({
  page,
}) => {
  await page.goto('/ru/');
  const nav = page.getByRole('navigation', { name: 'Основная навигация' });
  await nav.locator('a[href="#contact"]').click();
  await expect(page).toHaveURL(/\/ru\/#contact$/);
  await expect(page.locator('#contact')).toBeInViewport();
  await page.goBack();
  await expect(page).toHaveURL(/\/ru\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
});

test('terminal history resets completion and restores unfinished input', async ({
  page,
}) => {
  await page.goto('/en/');
  const input = page.getByRole('textbox', { name: 'Terminal command' });
  await input.fill('projects');
  await input.press('Enter');
  await input.fill('s');
  await input.press('Tab');
  await expect(input).toHaveValue('skills');
  await input.press('ArrowUp');
  await expect(input).toHaveValue('projects');
  await input.press('Tab');
  await expect(input).toHaveValue('projects');
  await expect(
    page.getByRole('button', { name: 'ENTER', exact: true }),
  ).toBeFocused();
  await input.focus();
  await input.press('ArrowDown');
  await expect(input).toHaveValue('skills');
});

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
    .getByRole('link', { name: 'CONTACT', exact: true })
    .click();
  await expect(page.locator('#mobile-navigation')).not.toBeVisible();
  await expect(page).toHaveURL(/\/en\/#contact$/);
  await expect(page.locator('#contact')).toHaveAttribute(
    'data-visible',
    'true',
  );
  await expect(page.locator('#contact h2')).toBeVisible();
  await expect(
    page.locator('#contact').getByRole('link', { name: /LinkedIn/ }),
  ).toHaveCount(0);
});

test('explicit language links override preferences and retain theme', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/ru/');
  await page.getByRole('button', { name: 'Переключить тему' }).click();
  const dark = await page
    .locator('html')
    .evaluate((element) => element.classList.contains('dark'));
  await page.goto('/en/#resume');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('#resume')).toBeInViewport();
  await expect
    .poll(() =>
      page
        .locator('html')
        .evaluate((element) => element.classList.contains('dark')),
    )
    .toBe(dark);
  await page.goto('/ru/#contact');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await expect(page.locator('#contact')).toBeInViewport();
  for (const href of await page
    .locator('a[href^="#"]')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href')!))) {
    await expect(page.locator(href)).toHaveCount(1);
  }
  expect(errors).toEqual([]);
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
