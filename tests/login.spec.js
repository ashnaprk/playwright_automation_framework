const { test, expect } = require('@playwright/test');
test('@Login with valid email & password', async ({ page }) => {

    await page.goto("https://eventhub.rahulshettyacademy.com/");
    await page.getByPlaceholder("you@email.com").fill("tonystark1@test.com");
    await page.getByLabel("password").fill("TyYpWVtcq73G@VH");
    await page.locator("#login-btn").click();
    await expect(page.getByText("Browse Events →")).toBeVisible();
});
test('@Login with invalid email & valid password', async ({ page }) => {
    await page.goto("https://eventhub.rahulshettyacademy.com/");
    await page.getByPlaceholder("you@email.com").fill("tonystark8@gmail.com");
    await page.getByLabel("password").fill("TyYpWVtcq73G@VH");
    await page.locator("#login-btn").click();
    await expect(page.getByText("Invalid email or password")).toBeVisible();

});
test('@Login with valid email & invalid password', async ({ page }) => {
    await page.goto("https://eventhub.rahulshettyacademy.com/");
    await page.getByPlaceholder("you@email.com").fill("tonystark1@test.com");
    await page.getByLabel("password").fill("TyYpWVtcq73G@VHjjjj");
    await page.locator("#login-btn").click();
    await expect(page.getByText("Invalid email or password")).toBeVisible();
});
test('@Login with invalid email & invalid password', async ({ page }) => {
    await page.goto("https://eventhub.rahulshettyacademy.com/");
    await page.getByPlaceholder("you@email.com").fill("tonystark77@gmail.com");
    await page.getByLabel("password").fill("TyYpWVtcq73G@VHjjjj");
    await page.locator("#login-btn").click();
    await expect(page.getByText("Invalid email or password")).toBeVisible();
});
test('@Login with  empty email &  valid password', async ({ page }) => {
    await page.goto("https://eventhub.rahulshettyacademy.com/");
    await page.getByLabel("password").fill("TyYpWVtcq73G@VH");
    await page.locator("#login-btn").click();
    await expect(page.getByText("Enter a valid email")).toBeVisible();
});

test('@Login with  valid email &  empty password', async ({ page }) => {
    await page.goto("https://eventhub.rahulshettyacademy.com/");
    await page.getByPlaceholder("you@email.com").fill("tonystark1@test.com");
    await page.locator("#login-btn").click();
    await expect(page.getByText("Password must be at least 6 characters")).toBeVisible();
});
test('@Login with empty email & empty password', async ({ page }) => {

    await page.goto("https://eventhub.rahulshettyacademy.com/");
    await page.locator("#login-btn").click();
    await expect(page.getByText("Enter a valid email")).toBeVisible();
    await expect(page.getByText("Password must be at least 6 characters")).toBeVisible();

});

test('@Login by pressing Enter after entering credentials', async ({ page }) => {

    await page.goto("https://eventhub.rahulshettyacademy.com/");
    await page.getByPlaceholder("you@email.com").fill("tonystark1@test.com");
    await page.getByLabel("password").fill("TyYpWVtcq73G@VH");
    await page.getByLabel("password").press('Enter');
    await expect(page.getByText("Browse Events →")).toBeVisible();
});
test('@Email without @ symbol', async ({ page }) => {

    await page.goto("https://eventhub.rahulshettyacademy.com/");
    await page.getByPlaceholder("you@email.com").fill("tonystark1test.com");
    await page.getByLabel("password").fill("TyYpWVtcq73G@VH");
    await page.locator("#login-btn").click();
    await expect(page.getByText("Enter a valid email")).toBeVisible();
});
test('@Email without domain', async ({ page }) => {

    await page.goto("https://eventhub.rahulshettyacademy.com/");
    await page.getByPlaceholder("you@email.com").fill("tonystark1@test");
    await page.getByLabel("password").fill("TyYpWVtcq73G@VH");
    await page.locator("#login-btn").click();
    await expect(page.getByText("Enter a valid email")).toBeVisible();
});
test('@Email with leading/trailing spaces', async ({ page }) => {

    await page.goto("https://eventhub.rahulshettyacademy.com/");
    await page.getByPlaceholder("you@email.com").fill("  test@gmail.com");
    await page.getByLabel("password").fill("TyYpWVtcq73G@VH");
    await page.locator("#login-btn").click();
    await expect(page.getByText("Invalid email or password")).toBeVisible(); 
});
test('@Password is case-sensitive', async ({ page }) => {

    await page.goto("https://eventhub.rahulshettyacademy.com/");
    await page.getByPlaceholder("you@email.com").fill("tonystark1@test.com");
    await page.getByLabel("password").fill("TYYPWVTCQ73G@VH");
    await page.locator("#login-btn").click();
    await expect(page.getByText("Invalid email or password")).toBeVisible();
});
test('@Logout after login', async ({ page }) => {

    await page.goto("https://eventhub.rahulshettyacademy.com/");
    await page.getByPlaceholder("you@email.com").fill("tonystark1@test.com");
    await page.getByLabel("password").fill("TyYpWVtcq73G@VH");
    await page.locator("#login-btn").click();
    await expect(page.getByText("Browse Events →")).toBeVisible();
    await page.locator("#logout-btn").click();
    await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/login");

});

test('@Access protected page after logout', async ({ page }) => {

    await page.goto("https://eventhub.rahulshettyacademy.com/");
    await page.getByPlaceholder("you@email.com").fill("tonystark1@test.com");
    await page.getByLabel("password").fill("TyYpWVtcq73G@VH");
    await page.locator("#login-btn").click();
    await expect(page.getByText("Browse Events →")).toBeVisible();
    await page.locator("#logout-btn").click();
    await page.goto("https://eventhub.rahulshettyacademy.com/events");
    await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/login");

});

test('@SQL injection-style input', async ({ page }) => {

    await page.goto("https://eventhub.rahulshettyacademy.com/");
    await page.getByPlaceholder("you@email.com").fill("' OR '1'='1");
    await page.getByLabel("password").fill("anything' OR '1'='1");
    await page.locator("#login-btn").click();
    await expect(page).not.toHaveURL("https://eventhub.rahulshettyacademy.com/events");
});









