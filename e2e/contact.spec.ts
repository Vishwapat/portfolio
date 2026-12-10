import { expect, test } from "@playwright/test";

test.describe("contact form", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/contact");
    const form = page.getByRole("form", { name: "Contact form" });
    test.skip((await form.count()) === 0, "emailjs ids not set for this build");
  });

  test("shows inline errors and sends nothing when empty", async ({ page }) => {
    let sent = 0;
    await page.route("https://api.emailjs.com/**", (route) => {
      sent += 1;
      return route.fulfill({ status: 200, body: "OK" });
    });
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByText("Please add your name.")).toBeVisible();
    await expect(page.getByLabel("Name")).toBeFocused();
    expect(sent).toBe(0);
  });

  test("posts to emailjs and confirms", async ({ page }) => {
    let body: Record<string, unknown> | null = null;
    await page.route("https://api.emailjs.com/**", async (route) => {
      body = route.request().postDataJSON();
      await route.fulfill({ status: 200, body: "OK" });
    });
    await page.getByLabel("Name").fill("Ada Lovelace");
    await page.getByLabel("Email").fill("ada@example.com");
    await page
      .getByLabel("Message", { exact: true })
      .fill("We have a summer internship you might like.");
    // human paced, past the bot timer
    await page.waitForTimeout(2600);
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("status")).toContainText("Thanks");
    expect(body).toMatchObject({
      template_params: { name: "Ada Lovelace", email: "ada@example.com" },
    });
  });

  test("tells the visitor when sending fails", async ({ page }) => {
    await page.route("https://api.emailjs.com/**", (route) =>
      route.fulfill({ status: 500, body: "error" }),
    );
    await page.getByLabel("Name").fill("Ada Lovelace");
    await page.getByLabel("Email").fill("ada@example.com");
    await page
      .getByLabel("Message", { exact: true })
      .fill("We have a summer internship you might like.");
    await page.waitForTimeout(2600);
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByText(/did not go through/)).toBeVisible();
  });
});
