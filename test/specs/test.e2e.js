const { expect, driver } = require('@wdio/globals')
const RegistrationPage = require('../../pages/registrationPage').default;
const LoginPage = require('../../pages/loginPage');



describe('Assertion Tests', () => {
  let loginPage, registrationPage;

  beforeEach(async () => {
    loginPage = new LoginPage(driver);
    registrationPage = new RegistrationPage(driver);
    await registrationPage.appiumClient.resetApp();
  });

  it('Login page.', async () => {
    await loginPage.enterCredentials({
      email: "qwerty@qwe.qwe",
      password: "qwertyuioP_1",
    });
    await loginPage.pause(2000);
    await loginPage.appiumClient.getRenderTree();
    await loginPage.appiumClient.getWidgetDiagnostics(loginPage._loginButton);
    const actualData = await loginPage.getActualData();
    const expectedData = await loginPage.getExpectedData();
    loginPage.assert.deepEqual(actualData, expectedData);
  });

  it('Registaration page.', async () => {
    await loginPage.tapSignUpTextButton();
    await registrationPage.enterCredentialsAndTapRegisterButton({
      email: "qwerty@qwe.qwe",
      password: "qwertyuioP_",
      confirmPassword: "qwertyuioP_1"
    })
    await registrationPage.pause(5000);
    const actualData = await registrationPage.getActualData({
      passwordMissingNumber: true,
      passwordsDoNotMatch: true
    });
    const expectedData = await registrationPage.getExpectedData({
      passwordMissingNumber: true,
      passwordsDoNotMatch: true
    });
    registrationPage.assert.deepEqual(actualData, expectedData);
  });

});