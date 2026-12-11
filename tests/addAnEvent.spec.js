const { test, expect } = require('@playwright/test');
function futureDateValue() {
    const date = new Date();
    date.setDate(date.getDate() + 7);
    return date.toISOString().slice(0, 16);
}
test('@Add an Event', async ({ page }) => {

await page.goto("https://eventhub.rahulshettyacademy.com/login");
await page.getByPlaceholder("you@email.com").fill("tonystark@gmail.com");
await page.getByLabel("password").fill("Ashnaprk@1998");
await page.locator("#login-btn").click();
await expect(page.getByText("Browse Events →").isVisible());

await page.getByRole('button',{name:"Admin"}).click();
await page.getByRole('navigation').getByRole('link', { name: 'Manage Events' }).click();
const eventTitle=`Test Event ${Date.now()}`;
await page.locator("#event-title-input").fill(eventTitle);
await page.locator("#admin-event-form textarea").fill("Stand Up Comedy Training");
await page.getByLabel("city").fill("Kochi");
await page.getByLabel("category").selectOption("Workshop");
await page.getByLabel("venue").fill("LULU Mall");
await page.getByLabel("Event Date & Time").fill(futureDateValue());
await page.getByLabel("Price ($)").fill("10");
await page.getByLabel("Total Seats").fill("50");
await page.locator("#add-event-btn").click();
await expect(page.getByText("getByText('✓Event created!×')").isVisible());

await page.locator("#nav-events").click();
const eventCard=await page.getByTestId("event-card");
await expect(eventCard.first()).toBeVisible();
const eventTitlesList = await page.locator("h3").allTextContents();
console.log(eventTitlesList);

const matchingCard=eventCard.filter({hasText:eventTitle});
await expect(matchingCard).toBeVisible({ timeout: 5000 });
const seatText = await matchingCard.getByText(/seats/i).innerText();
const seatsBeforeBooking = parseInt(seatText.match(/\d+/)[0]);
console.log("Seats before booking:", seatsBeforeBooking);

await matchingCard.getByTestId("book-now-btn").click();

await expect(page.locator("#ticket-count")).toHaveText("1");

await page.getByLabel("Full Name").fill("SpiderMan");
await page.locator("#customer-email").fill("spiderman@gmail.com");
await page.getByPlaceholder("+91 98765 43210").fill("+91 98765 43210");
await page.locator(".confirm-booking-btn").click();
await expect(page.getByText("Booking Confirmed!")).toBeVisible();
//await page.pause()

await page.locator("#nav-events").click();
await page.waitForLoadState('networkidle')
const updatedCard = page.getByTestId("event-card").filter({ hasText: eventTitle });
await expect(updatedCard).toBeVisible({ timeout: 5000 });
const seatAfterText = await updatedCard.getByText(/seats/i).innerText();
const seatsAfterBooking = parseInt(seatAfterText.match(/\d+/)[0]);

expect(seatsAfterBooking).toBe(seatsBeforeBooking - 1);
console.log("Seats after booking:", seatsAfterBooking);

});