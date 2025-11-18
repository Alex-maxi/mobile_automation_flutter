import BasePage from './BasePage';

class RegistrationPage extends BasePage {
  constructor(driver) {
    super(driver);
    this._registrationEmailFieldLabel = this.find.byValueKey('registrationEmailFieldLabel');
    this._registrationEmailFieldHint = this.find.byValueKey('registrationEmailFieldHint');

    this._registrationPasswordFieldLabel = this.find.byValueKey('registrationPasswordFieldLabel');
    this._registrationPasswordFieldHint = this.find.byValueKey('registrationPasswordFieldHint');

    this._registrationConfirmPasswordFieldLabel = this.find.byValueKey('registrationConfirmPasswordFieldLabel');
    this._registrationConfirmPasswordFieldHint = this.find.byValueKey('registrationConfirmPasswordFieldHint');
    this._registrationPageAppBarTitle = this.find.byValueKey("registrationPageAppBarTitle");
    this._registrationTitle = this.find.byValueKey('registrationTitle');
    this._registrationEmailField = this.find.byValueKey('registrationEmailField');
    this._registrationPasswordField = this.find.byValueKey('registrationPasswordField');
    this._registrationPasswordError = this.find.byValueKey('passwordError');
    this._registrationConfirmPasswordError = this.find.byValueKey('passwordConfirmError');
    this._registrationConfirmPasswordField = this.find.byValueKey('registrationConfirmPasswordField');
    this._registrationSuccessSnackbar = this.find.byValueKey('registrationSuccessSnackbar');
    this._registerButton = this.find.byValueKey('registerButton');
    this._registerButtonText = this.find.byValueKey('registerButtonText');
    this._signInLink = this.find.byValueKey('signInLink');
  }

  expectedData = {
    registrationTitle: 'Sign Up',
    registrationSuccessMessage: 'Registration successful!',
  };

  async waitForLoad(timeout = 10000) {
    await this.waitForElement(this._registrationTitle, timeout);
  }

  async enterEmail(email) {
    await this.enterText(this._registrationEmailField, email);
  }

  async enterPassword(password) {
    await this.enterText(this._registrationPasswordField, password);
  }

  async enterConfirmPassword(confirmPassword) {
    await this.enterText(this._registrationConfirmPasswordField, confirmPassword);
  }

  async tapRegisterButton() {
    await this.tap(this._registerButton);
  }

  async isSuccessSnackbarDisplayed() {
    return await this.isDisplayed(this._registrationSuccessSnackbar);
  }

  async isSignInLinkDisplayed() {
    return await this.isDisplayed(this._signInLink);
  }

  async tapSignInLink() {
    await this.tap(this._signInLink);
  }

  async enterCredentialsAndTapRegisterButton({email, password, confirmPassword}) {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.enterConfirmPassword(confirmPassword);
    await this.tapRegisterButton();
  }

  getExpectedData({
    emailIsEmpty = false,
    emailIsInvalid = false,
    passwordIsEmpty = false,
    passwordTooShort = false,
    passwordMissingUppercase = false,
    passwordMissingNumber = false,
    passwordMissingSpecialChar = false,
    confirmPasswordIsEmpty = false,
    passwordsDoNotMatch = false,
    snackbarDisplayed = false
    } = {}) {
      return {
        getAppBarTitleText: "Registration Page",
        getTitleText: "Create Account",
        // Email Field
        getEmailFieldLabelText: "Email",
        getEmailFieldHintText: "Enter your email",
        // Password Field
        getPasswordFieldLabelText: "Password",
        getPasswordFieldHintText: "Enter your password",
        // Confirm Password Field
        getConfirmPasswordFieldLabelText: "Confirm Password",
        getConfirmPasswordFieldHintText: "Re-enter your password",
        // Button and Links
        getRegisterButtonText: "Register",
        getSuccessSnackbarText: snackbarDisplayed ? "Registration successful!" : "",
        getSignInLinkText: "Sign In",
        // Error Messages
        getEmailErrorMessageText: emailIsEmpty ? 'Email is required' :
          emailIsInvalid
          ? 'Enter a valid email'
          : "",
        getPasswordErrorMessageText: passwordIsEmpty
          ? "Password is required" :
          passwordTooShort ? "Password must be at least 8 characters" :
          passwordMissingUppercase ? "Password must contain at least one uppercase letter" :
          passwordMissingNumber ? "Password must contain at least one number" :
          passwordMissingSpecialChar ? "Password must contain at least one special character" :
        '',
        getConfirmPasswordErrorMessageText: confirmPasswordIsEmpty ? 'Confirm password is required' :
          passwordsDoNotMatch ? 'Passwords do not match' :
        ''
    }
  }

  async getActualData({
    emailIsEmpty = false,
    emailIsInvalid = false,
    passwordIsEmpty = false,
    passwordTooShort = false,
    passwordMissingUppercase = false,
    passwordMissingNumber = false,
    passwordMissingSpecialChar = false,
    confirmPasswordIsEmpty = false,
    passwordsDoNotMatch = false,
    snackbarDisplayed = false
  } = {}) {
    return {
      getAppBarTitleText: await this.getText(this._registrationPageAppBarTitle),
      getTitleText: await this.getText(this._registrationTitle),
      // Email Field
      getEmailFieldLabelText: await this.getText(this._registrationEmailFieldLabel),
      getEmailFieldHintText: await this.getText(this._registrationEmailFieldHint),
      // Password Field
      getPasswordFieldLabelText: await this.getText(this._registrationPasswordFieldLabel),
      getPasswordFieldHintText: await this.getText(this._registrationPasswordFieldHint),
      // Confirm Password Field
      getConfirmPasswordFieldLabelText: await this.getText(this._registrationConfirmPasswordFieldLabel),
      getConfirmPasswordFieldHintText: await this.getText(this._registrationConfirmPasswordFieldHint),
      // Button and Links
      getRegisterButtonText: await this.getText(this._registerButtonText),
      getSuccessSnackbarText: snackbarDisplayed
        ? await this.getText(this._registrationSuccessSnackbar)
        : "",
      getSignInLinkText: await this.getText(this._signInLink),
      // Error Messages
      getEmailErrorMessageText: emailIsEmpty || emailIsInvalid
        ? await this.getText(this._registrationEmailError)
        : "",
      getPasswordErrorMessageText: passwordIsEmpty || passwordTooShort || passwordMissingUppercase || passwordMissingNumber || passwordMissingSpecialChar
        ? await this.getText(this._registrationPasswordError)
        : "",
      getConfirmPasswordErrorMessageText: confirmPasswordIsEmpty || passwordsDoNotMatch
        ? await this.getText(this._registrationConfirmPasswordError)
        : "",
    }
  }

}

export default RegistrationPage;