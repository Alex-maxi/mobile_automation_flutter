const find = require('appium-flutter-finder');
const helpers = require('../utils/helpers');
const fs = require('fs');
const config = require('../config/wdio.android.conf');

class AppiumClient {
  constructor(driver) {
    this.driver = driver;
    this.appId = config.config.capabilities[0]['appium:appPackage'];
  }

  // ==================
  // SESSION Commands
  // ==================

  async checkHealth() {
    return await this.driver.execute('flutter:checkHealth');
  }

  async clearTimeline() {
    return await this.driver.execute('flutter:clearTimeline');
  }

  async forceGC() {
    return await this.driver.execute('flutter:forceGC');
  }

  async getRenderTree() {
    const treeText = await this.driver.execute('flutter:getRenderTree');
    const filename = `render_tree_${new Date().toISOString().replace(/:/g, '-')}.txt`;
    fs.writeFileSync(filename, treeText.replace(/\r?\n/g, "\n"), "utf8");
    return filename;
  }

  async requestData(data) {
    return await this.driver.execute('flutter:requestData', JSON.stringify(data));
  }

  async setFrameSync(frameSync, durationMilliseconds = 0) {
    return await this.driver.execute('flutter:setFrameSync', frameSync, durationMilliseconds);
  }

  async screenshot(filePath = null) {
    if (filePath) {
      return await this.driver.saveScreenshot(filePath);
    }
    return await this.driver.takeScreenshot();
  }

  async setTextEntryEmulation(emulate = true) {
    return await this.driver.execute('flutter:setTextEntryEmulation', emulate);
  }

  async getVMInfo() {
    return await this.driver.execute('flutter:getVMInfo');
  }

  async setIsolateId(isolateId) {
    return await this.driver.execute('flutter:setIsolateId', isolateId);
  }

  async getIsolate(isolateId = null) {
    if (isolateId) {
      return await this.driver.execute('flutter:getIsolate', isolateId);
    }
    return await this.driver.execute('flutter:getIsolate');
  }

  async waitForFirstFrame() {
    return await this.driver.execute('flutter:waitForFirstFrame');
  }

  // ==================
  // WIDGET Commands
  // ==================

  async clearTextbox(finder) {
    return await this.driver.elementClear(finder);
  }

  async enterText(finder, text, options = {}) {
    if (options.focus) {
      await this.click(finder);
      return await this.driver.execute('flutter:enterText', text);
    }
    return await this.driver.elementSendKeys(finder, text);
  }

  async getBottomLeft(finder) {
    return await this.driver.execute('flutter:getBottomLeft', finder);
  }

  async getBottomRight(finder) {
    return await this.driver.execute('flutter:getBottomRight', finder);
  }

  async getCenter(finder) {
    return await this.driver.execute('flutter:getCenter', finder);
  }

  async getRenderObjectDiagnostics(finder, options = {}) {
    const defaultOptions = { includeProperties: true, subtreeDepth: 5, ...options };
    return await this.driver.execute('flutter:getRenderObjectDiagnostics', finder, defaultOptions);
  }

  async getWidgetDiagnostics(finder, options = {}) {
    const defaultOptions = { includeProperties: true, subtreeDepth: 5, ...options };
    return await this.driver.execute('flutter:getWidgetDiagnostics', finder, defaultOptions);
  }

  async getSemanticsId(finder) {
    return await this.driver.execute('flutter:getSemanticsId', finder);
  }

  async getText(finder) {
    return await this.driver.getElementText(finder);
  }

  async getTopLeft(finder) {
    return await this.driver.execute('flutter:getTopLeft', finder);
  }

  async getTopRight(finder) {
    return await this.driver.execute('flutter:getTopRight', finder);
  }

  async tap(finder, options = {}) {
    const timeout = options.timeout || 5000;
    return await this.driver.execute('flutter:clickElement', finder, { timeout });
  }

  async click(finder) {
    return await this.driver.elementClick(finder);
  }

  async longTap(finder, durationMilliseconds = 10000, frequency = 30) {
    return await this.driver.execute('flutter:longTap', finder, { durationMilliseconds, frequency });
  }

  async scroll(finder, options = {}) {
    const defaultOptions = {
      dx: options.dx || 50,
      dy: options.dy || -100,
      durationMilliseconds: options.durationMilliseconds || 200,
      frequency: options.frequency || 30,
    };
    return await this.driver.execute('flutter:scroll', finder, defaultOptions);
  }

  async scrollIntoView(finder, options = {}) {
    const defaultOptions = {
      alignment: options.alignment || 0.1,
      timeout: options.timeout || 30000,
    };
    return await this.driver.execute('flutter:scrollIntoView', finder, defaultOptions);
  }

  async scrollUntilVisible(containerFinder, options = {}) {
    const defaultOptions = {
      item: options.item,
      dxScroll: options.dxScroll || 90,
      dyScroll: options.dyScroll || -400,
      waitTimeoutMilliseconds: options.waitTimeoutMilliseconds || 20000,
    };
    return await this.driver.execute('flutter:scrollUntilVisible', containerFinder, defaultOptions);
  }

  async scrollUntilTapable(containerFinder, options = {}) {
    const defaultOptions = {
      item: options.item,
      dxScroll: options.dxScroll || 90,
      dyScroll: options.dyScroll || -400,
      waitTimeoutMilliseconds: options.waitTimeoutMilliseconds || 20000,
    };
    return await this.driver.execute('flutter:scrollUntilTapable', containerFinder, defaultOptions);
  }

  async waitFor(finder, timeoutMilliseconds = 100) {
    return await this.driver.execute('flutter:waitFor', finder, timeoutMilliseconds);
  }

  async waitForAbsent(finder, timeoutMilliseconds = 10000) {
    return await this.driver.execute('flutter:waitForAbsent', finder, timeoutMilliseconds);
  }

  async waitForTappable(finder, timeoutMilliseconds = 10000) {
    return await this.driver.execute('flutter:waitForTappable', finder, timeoutMilliseconds);
  }

  // ==================
  // VISIBILITY ASSERTIONS
  // ==================

  async assertVisible(locator) {
    const loc = helpers.base64ToObject(locator);
    try {
      const assertion = await this.driver.execute('flutter:assertVisible', { key: loc.keyValueString })
      return !assertion;
    } catch(error) {
      console.log(error);
      return false;
    }
  }

  async assertNotVisible(locator) {
    return await this.driver.execute('flutter:assertNotVisible', locator);
  }

  async assertTappable(locator) {
    return await this.driver.execute('flutter:assertTappable', locator);
  }

  // ==================
  // HELPER Methods
  // ==================

  /**
   * Normalize locator to finder object
   * @param {string|object|function} locator - string key, finder object, or function
   * @returns {object} normalized finder
   */
  _normalizeFinder(locator) {
    if (!locator) throw new Error('Locator is required');
    if (typeof locator === 'function') return this._normalizeFinder(locator());
    if (typeof locator === 'string') return { key: locator };
    return locator;
  }

  /**
   * Find element by Flutter finder
   * @param {object} finder - Flutter finder
   * @returns {Promise<WebdriverIO.Element>} WDIO element wrapper
   */
  async findElement(finder) {
    const value = this._normalizeFinder(finder);
    return await this.driver.$({ using: 'flutter', value });
  }

  /**
   * Set value in input field
   * @param {object} finder - Flutter finder
   * @param {string} value - value to set
   */
  async enterText(finder, value) {
    await driver.elementSendKeys(finder, value);
  }

  /**
   * Get element text
   * @param {object} finder - Flutter finder
   * @returns {Promise<string>} element text
   */
  async getElementText(finder) {
    const el = await this.findElement(finder);
    return await el.getText();
  }

  /**
   * Check if element is displayed
   * @param {object} finder - Flutter finder
   * @returns {Promise<boolean>} true if displayed, false otherwise
   */
  async isElementDisplayed(finder) {
    try {
      const el = await this.findElement(finder);
      return await el.isDisplayed();
    } catch {
      return false;
    }
  }

  /**
   * Wait for element to appear
   * @param {object} finder - Flutter finder
   * @param {number} timeout - wait timeout in ms
   * @returns {Promise<WebdriverIO.Element>} found element
   */
  async waitForElementToAppear(finder, timeout = 10000) {
    const value = this._normalizeFinder(finder);
    try {
      await this.driver.waitUntil(async () => {
        try {
          const el = await this.driver.$({ using: 'flutter', value });
          return await el.isDisplayed();
        } catch {
          return false;
        }
      }, { timeout, interval: 400, timeoutMsg: `Element not found за ${timeout}мс` });
      return await this.driver.$({ using: 'flutter', value });
    } catch (err) {
      throw err;
    }
  }

  /**
   * Wait for text to appear in element
   * @param {object} finder - Flutter finder
   * @param {string} expectedText - expected text
   * @param {number} timeout - wait timeout in ms
   */
  async waitForElementText(finder, expectedText, timeout = 10000) {
    const value = this._normalizeFinder(finder);
    await this.driver.waitUntil(async () => {
      try {
        const el = await this.driver.$({ using: 'flutter', value });
        const text = await el.getText();
        return text === expectedText;
      } catch {
        return false;
      }
    }, { timeout, interval: 300, timeoutMsg: `Text "${expectedText}" is absent after waiting ${timeout}ms.` });
  }

  /**
   * Pause execution
   * @param {number} ms - milliseconds to pause
   */
  async pause(ms) {
    await this.driver.pause(ms);
  }

  // ==================
  // APP LIFECYCLE Methods
  // ==================

  async terminateApp() {
    console.log(`Terminating app with ID: ${this.appId}`);
    return await this.driver.terminateApp(this.appId);
  }

  async activateApp() {
    return await this.driver.activateApp(this.appId);
  }

  async resetApp() {
    await this.terminateApp(this.appId);
    return await this.activateApp(this.appId);
  }
}

module.exports = AppiumClient;
