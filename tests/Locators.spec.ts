import {test, expect, Locator} from '@playwright/test'

test("Verify playwright Locators - getByAltText", async({page}) => {
    await page.goto("https://demo.nopcommerce.com");
    const logo : Locator = page.getByAltText("nopCommerce demo store");
    await expect(logo).toBeVisible();
});

test("Verify playwright Locators - getByText", async({page}) => {
    await page.goto("https://demo.nopcommerce.com");
    const welcomeText : Locator = page.getByText("Welcome to our store"); //complete string
    //OR
    //const welcomeText : Locator = page.getByText("Welcome to"); //substring
    //OR
    //const welcomeText : Locator = page.getByText(/Welcome\s+To\s+Our\s+Store/i); //regular expression, 'i' is to say that it should act as per case insensitive
    await expect(welcomeText).toBeVisible();
});

test("Verify playwright Locators - getByRole", async({page}) => {
    await page.goto("https://demo.nopcommerce.com");
    //await page.waitForTimeout(5000);
    await page.getByRole("link", {name : 'Register'}).click();
    //await page.waitForTimeout(10000);
    const registerHeader : Locator = page.getByRole("heading", {name : 'Register'});
    await expect(registerHeader).toBeVisible();
});

test("Verify playwright Locators - getByLabel", async({page}) => {
    await page.goto("https://demo.nopcommerce.com");
    //await page.waitForTimeout(5000);
    await page.getByRole("link", {name : 'Register'}).click();
    //await page.waitForTimeout(10000);
    await page.getByLabel('First name:').fill("Srikanth");
    await page.getByLabel('Last name:').fill("G");
    await page.getByLabel('Email:').fill("Srikanth.goulapalli@gmail.com");
});

test("Verify playwright Locators - getByPlaceHolder", async({page}) => {
    await page.goto("https://demo.nopcommerce.com");
    await page.getByPlaceholder('Search store').fill('Apple');
});

test("Verify playwright locations - getByTitle", async() => {



});

test("Verify playwright locations - getByTestId", async() => {


});