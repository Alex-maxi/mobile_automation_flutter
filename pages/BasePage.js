const find = require('appium-flutter-finder');
const helpers = require('../utils/helpers');
const AppiumClient = require('../utils/AppiumClient');
const Assertion = require('../utils/Assertion');

class BasePage {
  constructor(driver) {
    this.driver = driver;
    this.appiumClient = new AppiumClient(driver);
    this.find = find;
    this.assert = Assertion;
    this.helpers = helpers;
  }

  // Normalize locator: accept string key | finder object | function returning finder
  _normalizeFinder(locator) {
    if (!locator) throw new Error('Locator is required');
    if (typeof locator === 'object') return helpers.base64ToObject(locator).keyValueString;
    if (typeof locator === 'string') return locator;
  }

  // Return a WDIO element wrapper for a Flutter finder
  async findElement(finder) {
    const locator = helpers.base64ToObject(finder);
    const value = this._normalizeFinder(finder);
    let isElementVisible = await this.appiumClient.assertVisible(value);
    isElementVisible
      ? console.log(`>>> Element "${locator.keyValueString}" is visible.`)
      : console.log(`>>> Element "${locator.keyValueString}" is not visible.`)
    return isElementVisible;
  }

  // Get text using element wrapper
  async getText(finder) {
    if (await this.findElement(finder)) {
      try {
        const text = await this.driver.getElementText(finder)
        return text != undefined ? text : "";
      } catch(e) {
        console.log(e);
        return ""
      }
    } else {
      return "";
    }
  }

  // Get text using element wrapper
  async enterText(finder, value) {
    return await this.findElement(finder)
      ? await this.appiumClient.enterText(finder, value)
      : false
  }

  // Click element using element wrapper
  async tap(finder) {
    await this.findElement(finder);
    await this.appiumClient.tap(finder);
  }

  // Scroll the element into view
  async scrollIntoView(finder, alignment = 0.1) {
    const value = this._normalizeFinder(finder);
    await this.driver.execute('flutter', 'scrollIntoView', { finder: value, alignment });
  }

  // Check visibility of element
  async isDisplayed(finder) {
    helpers.base64ToObject(finder);
    try {
      const el = await this.findElement(finder);
      return await el.isDisplayed();
    } catch {
      return false;
    }
  }

  // Pause execution
  async pause(ms) {
    await this.driver.pause(ms);
  }
}

module.exports = BasePage;