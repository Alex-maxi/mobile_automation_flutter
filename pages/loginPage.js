const BasePage = require('./BasePage');

class LoginPage extends BasePage {
  constructor(driver) {
    super(driver);
    this._emailFieldLabel = this.find.byValueKey("emailFieldLabel");
    this._emailFieldHint = this.find.byValueKey("emailFieldHint");
    this._emailErrorMessage = this.find.byValueKey("emailError");

    this._loginPassErrorMessage = this.find.byValueKey("loginPassErrorMessage");

    this._passwordFieldLabel = this.find.byValueKey("passwordFieldLabel");
    this._passwordFieldHint = this.find.byValueKey("passwordFieldHint");
    this._passwordErrorMessage = this.find.byValueKey("passwordError");

    this._loginPageAppBarTitle = this.find.byValueKey("loginPageAppBarTitle");
    this._loginTitle = this.find.byValueKey("loginTitle");
    this._emailField = this.find.byValueKey("emailField");
    this._passwordField = this.find.byValueKey("passwordField");
    this._loginErrorMessage = this.find.byValueKey("loginErrorMessage");
    this._loginButton = this.find.byValueKey("loginButton");
    this._loginButtonText = this.find.byValueKey("loginButtonText");
    this._signUpLink = this.find.byValueKey("signUpLink");
  }


  async waitForLoad(timeout = 10000) {
    await this.waitForElement(this._loginTitle, timeout);
  }

  async enterEmail(email) {
    await this.enterText(this._emailField, email);
  }

  async enterPassword(password) {
    await this.enterText(this._passwordField, password);
  }

  async tapLoginButton() {
    await this.tap(this._loginButton);
  }

  async tapSignUpTextButton() {
    await this.tap(this._signUpLink);
  }

  async getErrorMessage() {
    return await this.getText(this._loginErrorMessage);
  }

  async isSignUpVisible() {
    return await this.isDisplayed(this._signUpLink);
  }

  async enterCredentials({ email, password }) {
    await this.enterEmail(email);
    await this.enterPassword(password);
  }

  async enterCredentialsAndLogin({ email, password }) {
    await this.enterCredentials({ email, password });
    await this.tapLoginButton();
  }

  getExpectedData({
    emailIsInvalid = false,
    validationErrorDisplayed = false
    } = {}) {
      return {
        getAppBarTitleText: "Login Page",
        getTitleText: "Sign In",
        // Email Field
        getEmailFieldLabelText: "Email",
        getEmailFieldHintText: "Enter your email",
        // Password Field
        getPasswordFieldLabelText: "Password",
        getPasswordFieldHintText: "Enter your password",
        // Button and Links
        getLoginButtonText: "Login",
        getSignUpLinkText: "Sign Up",
        // Error Messages
        getEmailErrorMessageText: emailIsInvalid ? 'Enter a valid email' : "",
        getValidationErrorMessageText: validationErrorDisplayed
          ? "Incorrect login or password" : "",
    }
  }

  async getActualData({
    emailIsInvalid = false,
    validationErrorDisplayed = false
  } = {}) {
    return {
      getAppBarTitleText: await this.getText(this._loginPageAppBarTitle),
      getTitleText: await this.getText(this._loginTitle),
      // Email Field
      getEmailFieldLabelText:  await this.getText(this._emailFieldLabel),
      getEmailFieldHintText: await this.getText(this._emailFieldHint),
      // Password Field
      getPasswordFieldLabelText: await this.getText(this._passwordFieldLabel),
      getPasswordFieldHintText: await this.getText(this._passwordFieldHint),
      // Button and Links
      getLoginButtonText: await this.getText(this._loginButtonText),
      getSignUpLinkText: await this.getText(this._signUpLink),
      // Error Messages
      getEmailErrorMessageText: emailIsInvalid
        ? await this.getText(this._emailErrorMessage) : "",
      getValidationErrorMessageText: validationErrorDisplayed
        ? await this.getText(this._loginPassErrorMessage) : "",
    }
  }

}

module.exports = LoginPage;
