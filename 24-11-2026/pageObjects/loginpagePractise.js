class loginpagePractise {


    /**
     * 
     * @param {import("@playwright/test").Page} page 
     */
    constructor(page) {
        this.page = page;
        this.baseURL = "https://rahulshettyacademy.com/loginpagePractise/";
        this.userName = this.page.getByLabel("username");
        this.password = this.page.getByLabel("password");
        this.loginBtn = this.page.getByRole("button", { name: "login" });
        this.termsCheckbox = this.page.getByRole("checkbox",{name:/terms/});
    }

    async gotoLoginPracicePage() {
        await this.page.goto(this.baseURL);
        // console.log(process.env.USER_ID);
        // console.log(process.env.USER_PWD);
        // await page.getByLabel("username").fill(process.env.USER_ID);
        // await page.getByLabel("password").fill(process.env.USER_ID);
        // await page.getByRole("button", { name: "login" }).click();
        // await expect(page.getByText("Empty  username/password.")).toBeVisible();
    }

    async loginWithCreds(){ 
        await this.userName .fill(process.env.USER_ID);
        await this.password.fill(process.env.USER_ID);
        await this.termsCheckbox.check();
        await this.loginBtn.click();
    }
}



export { loginpagePractise };