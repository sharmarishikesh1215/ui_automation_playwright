exports.LoginPage = class LoginPage {

  constructor(page) {
    this.page = page;
    this.username = "testplaywrightautomation@gmail.com";
    this.password = "Test@123";
    this.url = "https://demoblaze.com/";
    this.loginLink = "//a[@id='login2']";
    this.usernameInput = "//input[@id='loginusername']";
    this.passwordInput = "//input[@id='loginpassword']";
    this.loginButton = "//button[contains(text() ,'Log in')]";
  }

  async login(username, password) {
    await this.page.click(this.loginLink);
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }

  async nativeLogin() {
    await this.page.goto(this.url);
    await this.login(this.username, this.password);
  }
};
