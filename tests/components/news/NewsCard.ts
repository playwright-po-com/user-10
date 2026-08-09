import { type Locator, type Page } from '@playwright/test';
import { BaseComponent } from '../../pages/base/BaseComponent';

/**
 * Component Object однієї новини (`#newsContainer`).
 */
export class NewsCard extends BaseComponent {
  public readonly DETAILS_LINK_LABEL = 'Детальніше' as const;

  private readonly newsDate: Locator;
  private readonly newsTitle: Locator;
  private readonly detailsLink: Locator;

  constructor(page: Page, cardRoot: Locator) {
    super(page, cardRoot);
    this.newsDate = this.root.locator('#newsDate');
    this.newsTitle = this.root.locator('#newsTitle');
    this.detailsLink = this.root.locator('#detailButton a');
  }

  async openDetails(): Promise<void> {
    await this.detailsLink.click();
  }

  async getTitle(): Promise<string> {
    return (await this.newsTitle.innerText()).trim();
  }

  getTitleLocator(): Locator {
    return this.newsTitle;
  }

  getDateLocator(): Locator {
    return this.newsDate;
  }

  getDetailsLink(): Locator {
    return this.detailsLink;
  }
}
