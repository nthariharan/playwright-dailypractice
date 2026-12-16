import {test,expect} from "@playwright/test";
import {loginpagePractise} from "../pageObjects/loginpagePractise";

test("Basic login check 1", async({page})=>{
    const loginPagePractise = new loginpagePractise(page);

    await loginPagePractise.gotoLoginPracicePage();
    await expect(loginPagePractise.userName).toBeVisible();
    await loginPagePractise.loginWithCreds();

    // await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    // console.log(process.env.USER_ID);
    // console.log(process.env.USER_PWD);
    // // await page.getByLabel("username").fill(process.env.USER_ID);
    // // await page.getByLabel("password").fill(process.env.USER_ID);
    // await page.getByRole("button",{name:"login"}).click();
    // await expect(page.getByText("Empty  username/password.")).toBeVisible();
});