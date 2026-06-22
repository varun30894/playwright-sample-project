import { test } from '@playwright/test';

test("Simple Automation script: ", async ({ page }) => {
    await page.goto("https://tutorialsninja.com/demo");

    await page.locator
        ("//li[@class='dropdown']//a[@title='My Account']").click();

    await page.locator
        ("//ul[@class='dropdown-menu dropdown-menu-right']//li[1]//a[text()='Register']").click();

    // Registration page Open

    await page.getByRole('textbox',{name:'First Name'}).fill("Tanvi");

    await page.getByRole('textbox',{name:'Last Name'}).fill('Lathiya');

    await page.getByRole('textbox',{name:'E-mail'}).fill("TL1@yopmail.com");

    await page.getByRole('textbox',{name:"Telephone"}).fill("1234567890");

    await page.getByRole("textbox",{name:'* Password',exact:true}).fill('Tanvi@123');

    await page.getByRole("textbox",{name:'* Password Confirm'}).fill('Tanvi@123');

    await page.getByRole('radio',{name:'Yes'}).check();

    await page.locator("//div[@class='pull-right']//input[@name='agree']").check();

    await page.getByRole("button",{name:"Continue"}).click();

    await page.waitForTimeout(2000);


})