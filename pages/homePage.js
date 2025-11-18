const BasePage = require('./BasePage');

class HomePage extends BasePage {
  constructor(driver) {
    super(driver);
    // Modal Dialog
    this.modalDialog = this.find.byValueKey('modalDialog');
    this.modalTitle = this.find.byValueKey('modalTitle');
    this.modalDescription = this.find.byValueKey('modalDescription');
    this.modalOkButton = this.find.byValueKey('modalOkButton');
    this.modalOkButtonText = this.find.byValueKey('modalOkButtonText');
    // AppBar
    this.homePageAppBar = this.find.byValueKey('homePageAppBar');
    this.homePageAppBarTitle = this.find.byValueKey('homePageAppBarTitle');
    this.logoutButton = this.find.byValueKey('logoutButton');
    this.logoutIcon = this.find.byValueKey('logoutIcon');
    // Main Conten =
    this.homePageScrollView = this.find.byValueKey('homePageScrollView');
    this.homePageMainColumn = this.find.byValueKey('homePageMainColumn');
    this.homePageTitle = this.find.byValueKey('homePageTitle');
    this.homePageSubtitle = this.find.byValueKey('homePageSubtitle');
    // Modal Butto =
    this.showModalButton = this.find.byValueKey('showModalButton');
    this.showModalButtonText = this.find.byValueKey('showModalButtonText');
    // Number Inpu =
    this.numberInputRow = this.find.byValueKey('numberInputRow');
    this.numberInput = this.find.byValueKey('numberInput');
    // List Control =
    this.showListButton = this.find.byValueKey('showListButton');
    this.showListButtonText = this.find.byValueKey('showListButtonText');
    this.hideListButton = this.find.byValueKey('hideListButton');
    this.hideListButtonText = this.find.byValueKey('hideListButtonText');
    this.// Dynami = List
    this.dynamicListContainer = this.find.byValueKey('dynamicListContainer');
    this.// Radi = Buttons
    this.radioButtonsContainer = this.find.byValueKey('radioButtonsContainer');
    this.radioButtonsLabel = this.find.byValueKey('radioButtonsLabel');
    this.// Checkboxe =
    this.checkboxesContainer = this.find.byValueKey('checkboxesContainer');
    this.checkboxesLabel = this.find.byValueKey('checkboxesLabel');
  }


  expectedData = {
    appBarTitle: 'Home',
  };

  async waitForLoad(timeout = 10000) {
    await this.waitForElement(this.homePageAppBarTitle, timeout);
  }

  // AppBar Actions
  async isAppBarDisplayed() {
    return await this.isDisplayed(this.homePageAppBar);
  }

  async getAppBarTitle() {
    return await this.getText(this.homePageAppBarTitle);
  }

  async tapLogout() {
    await this.click(this.logoutButton);
  }

  // Modal Actions
  async tapShowModal() {
    await this.click(this.showModalButton);
  }

  async isModalDisplayed(timeout = 5000) {
    return await this.isDisplayed(this.modalDialog);
  }

  async getModalTitle() {
    return await this.getText(this.modalTitle);
  }

  async getModalDescription() {
    return await this.getText(this.modalDescription);
  }

  async tapModalOkButton() {
    await this.click(this.modalOkButton);
  }

  async waitForModalToDisappear(timeout = 5000) {
    const start = Date.now();
    while (Date.now() - start < timeout) {
      try {
        const isVisible = await this.isDisplayed(this.modalDialog);
        if (!isVisible) return true;
      } catch {
        return true;
      }
      await this.pause(300);
    }
    throw new Error(`Modal did not disappear within ${timeout}ms`);
  }

  // Number Input Actions
  async enterNumber(number) {
    await this.setValue(this.numberInput, String(number));
  }

  async getNumberInputValue() {
    return await this.getText(this.numberInput);
  }

  // List Control Actions
  async tapShowList() {
    await this.click(this.showListButton);
  }

  async tapHideList() {
    await this.click(this.hideListButton);
  }

  async isDynamicListDisplayed() {
    return await this.isDisplayed(this.dynamicListContainer);
  }

  // Radio Buttons Actions
  async isRadioButtonsDisplayed() {
    return await this.isDisplayed(this.radioButtonsContainer);
  }

  async getRadioButtonsLabel() {
    return await this.getText(this.radioButtonsLabel);
  }

  // Checkboxes Actions
  async isCheckboxesDisplayed() {
    return await this.isDisplayed(this.checkboxesContainer);
  }

  async getCheckboxesLabel() {
    return await this.getText(this.checkboxesLabel);
  }

  // Scroll Actions
  async scrollIntoViewElement(locator, alignment = 0.1) {
    await this.scrollIntoView(locator, alignment);
  }

  // Main Page Title
  async getPageTitle() {
    return await this.getText(this.homePageTitle);
  }

  async getPageSubtitle() {
    return await this.getText(this.homePageSubtitle);
  }
}

module.exports = HomePage;
