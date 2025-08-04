exports.DashboardPage = class DashboardPage {
  constructor(page) {
    this.page = page;
    this.productLink = "//div[@id='tbodyid']//div//div//a";
    this.addToCartButton = "//a[text()='Add to cart']";
    this.cartLink = "//a[text()='Cart']";
    this.verifyItem = "(//tbody[@id='tbodyid']//tr)[1]";
  }

  async addProductToCart() {
    await this.page.click(this.productLink);
    await this.page.click(this.addToCartButton);
    await this.page.click(this.cartLink);
    await this.page.waitForTimeout(2000); 
  }
};
