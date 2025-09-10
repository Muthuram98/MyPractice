import { test, expect } from "@playwright/test";

test("Basic Elements", async ({ page }) => {
  page.goto("https://demoqa.com/elements");
  await page.click("//span[text()='Check Box']");
  await page.click("//label[@for='tree-node-home']//following::span");
  expect ((await page.locator("#tree-node-home").isChecked())).toBeTruthy()
  await page.selectOption()


})


test('select hidden', async({page})=>{

    await page.goto("https://demoqa.com/select-menu")

    await page.locator("#withOptGroup").isVisible();

    page.waitForTimeout(10000)

    await page.locator("#withOptGroup").click();

    const listofOption = await page.$$("//div[contains(@id,'react-select-2')]");

    for (const options of listofOption){

        const textvalue = await options.textContent()

        if (textvalue.includes("Group 2")){

            await options.click()
            break
        }
          console.log("textvalue : ", textvalue);

    }


})