import { type Locator, type Page } from '@playwright/test';
import { BaseModal } from './BaseModal';

export type RegistrationRole = 'Відвідувач' | 'Керівник';

export type RegistrationFormData = {
  lastName: string;
  firstName: string;
  phone: string;
  email: string;
  password: string;
  confirm: string;
};

/**
 * Component Object модалки реєстрації `.modal-registration`.
 */
export class RegistrationModal extends BaseModal {
  public readonly TITLE = 'Реєстрація' as const;
  public readonly SUBTITLE = 'Приєднуйтесь до ініціативи «Навчай українською»' as const;
  public readonly SUBMIT_LABEL = 'Зареєструватися' as const;

  private readonly title: Locator;
  private readonly subtitle: Locator;
  private readonly visitorRoleOption: Locator;
  private readonly managerRoleOption: Locator;
  private readonly lastNameInput: Locator;
  private readonly firstNameInput: Locator;
  private readonly phoneInput: Locator;
  private readonly emailInput: Locator;
  private readonly passwordInput: Locator;
  private readonly confirmPasswordInput: Locator;
  private readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, page.locator('.modal-registration'));
    // Docker: .registration-title / .registration-subtitle; Azure: .registration-header
    this.title = this.root.locator('.registration-title, .registration-header');
    this.subtitle = this.root.locator('.registration-subtitle');
    this.visitorRoleOption = this.root.getByText('Відвідувач', { exact: true });
    this.managerRoleOption = this.root.getByText('Керівник', { exact: true });
    this.lastNameInput = this.root.locator('#lastName');
    this.firstNameInput = this.root.locator('#firstName');
    this.phoneInput = this.root.locator('#phone');
    this.emailInput = this.root.locator('#email');
    this.passwordInput = this.root.locator('#password');
    this.confirmPasswordInput = this.root.locator('#confirm');
    this.submitButton = this.root.getByRole('button', { name: this.SUBMIT_LABEL, exact: true });
  }

  async selectRole(role: RegistrationRole): Promise<void> {
    if (role === 'Відвідувач') {
      await this.visitorRoleOption.click();
      return;
    }
    await this.managerRoleOption.click();
  }

  async fillRegistrationForm(data: RegistrationFormData): Promise<void> {
    await this.lastNameInput.fill(data.lastName);
    await this.firstNameInput.fill(data.firstName);
    await this.phoneInput.fill(data.phone);
    await this.emailInput.fill(data.email);
    await this.passwordInput.fill(data.password);
    await this.confirmPasswordInput.fill(data.confirm);
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  getTitleLocator(): Locator {
    return this.title;
  }

  getSubtitleLocator(): Locator {
    return this.subtitle;
  }

  getVisitorRoleOption(): Locator {
    return this.visitorRoleOption;
  }

  getManagerRoleOption(): Locator {
    return this.managerRoleOption;
  }

  getLastNameInput(): Locator {
    return this.lastNameInput;
  }

  getFirstNameInput(): Locator {
    return this.firstNameInput;
  }

  getPhoneInput(): Locator {
    return this.phoneInput;
  }

  getEmailInput(): Locator {
    return this.emailInput;
  }

  getPasswordInput(): Locator {
    return this.passwordInput;
  }

  getConfirmPasswordInput(): Locator {
    return this.confirmPasswordInput;
  }

  getSubmitButton(): Locator {
    return this.submitButton;
  }
}
