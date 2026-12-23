import { CartPage } from './CartPage.js';
import { CheckoutPage } from './CheckoutPage.js';
import { HomePage } from './HomePage.js';
import { OrderConfirmationPage } from './OrderConfirmationPage.js';
import { OrderDetailsPage } from './OrderDetailsPage.js';
import { OrdersPage } from './OrdersPage.js';
import { ShopLoginPage } from './ShopLoginPage.js';
import { SignOutPage } from './SignOutPage.js';

export class PageObjectManager {
  constructor(page) {
    this.loginPage = new ShopLoginPage(page);
    this.homePage = new HomePage(page);
    this.orderConfirmationPage = new OrderConfirmationPage(page);
    this.orderDetailsPage = new OrderDetailsPage(page);
    this.ordersPage = new OrdersPage(page);
    this.cartPage = new CartPage(page);
    this.checkoutPage = new CheckoutPage(page);
    this.signOutPage = new SignOutPage(page);
  }
}
