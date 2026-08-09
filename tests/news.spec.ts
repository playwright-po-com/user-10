import { test, expect } from '@playwright/test';
import { NewsDetailPage } from './pages/NewsDetailPage';
import { NewsPage } from './pages/NewsPage';

/**
 * Новини через POM + CO: NewsPage → NewsList → NewsCard / NewsDetailPage.
 * Текст/дата першої новини залежать від середовища (Docker vs Azure) — читаємо з картки.
 */
test.describe('News (POM + CO)', () => {
  test('News page shows title and first article', async ({ page }) => {
    const newsPage = new NewsPage(page);

    await newsPage.gotoNewsPage();
    await newsPage.waitForNewsLoaded();

    await expect(newsPage.getPageTitleLocator()).toBeVisible();

    const firstCard = newsPage.getNewsList().getFirstCard();
    await expect(firstCard.getTitleLocator()).toBeVisible();
    await expect(firstCard.getDateLocator()).toBeVisible();
    await expect(firstCard.getTitleLocator()).not.toHaveText('');
  });

  test('Open news details from list card', async ({ page }) => {
    const newsPage = new NewsPage(page);
    const newsDetailPage = new NewsDetailPage(page);

    await newsPage.gotoNewsPage();
    await newsPage.waitForNewsLoaded();

    const firstCard = newsPage.getNewsList().getFirstCard();
    const title = (await firstCard.getTitleLocator().innerText()).trim();
    await firstCard.openDetails();

    await expect(page).toHaveURL(/\/news\/\d+\/?$/);
    await expect(newsDetailPage.getMajorTitleLocator()).toHaveText(title);
    await expect(newsDetailPage.getContentTextLocator()).toBeVisible();
  });

  test('Pagination changes news list', async ({ page }) => {
    const newsPage = new NewsPage(page);

    await newsPage.gotoNewsPage();
    await newsPage.waitForNewsLoaded();

    const firstCard = newsPage.getNewsList().getFirstCard();
    const page1Title = (await firstCard.getTitleLocator().innerText()).trim();

    await newsPage.goToPage(2);

    await expect(firstCard.getTitleLocator()).not.toHaveText(page1Title);
  });
});
