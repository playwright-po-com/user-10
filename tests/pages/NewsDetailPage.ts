import { type Locator, type Page } from '@playwright/test';
import { ROUTES } from '../config/app.config';
import { SearchablePage } from './base/SearchablePage';

/**
 * Детальна новина `/news/:id`.
 */
export class NewsDetailPage extends SearchablePage {
  private readonly pageRoot: Locator;
  private readonly majorTitle: Locator;
  private readonly contentDate: Locator;
  private readonly contentText: Locator;

  constructor(page: Page) {
    super(page);
    this.pageRoot = page.locator('.news-page');
    this.majorTitle = page.locator('#major-title');
    this.contentDate = this.pageRoot.locator('.content-title');
    this.contentText = this.pageRoot.locator('.content-text');
  }

  async gotoNewsDetailPage(id: number | string): Promise<void> {
    await this.open(ROUTES.newsDetail(id));
  }

  getMajorTitleLocator(): Locator {
    return this.majorTitle;
  }

  getContentDateLocator(): Locator {
    return this.contentDate;
  }

  getContentTextLocator(): Locator {
    return this.contentText;
  }
}
