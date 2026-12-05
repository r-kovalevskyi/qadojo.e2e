import { test, expect } from "@playwright/test";

const uniqueUsername = () => `student-${Date.now()}-${Math.random()}`;
const uniqueEmail = () => `student-${Date.now()}-${Math.random()}@example.com`;

test.describe("Registration", { tag: "@auth" }, () => {
  test("user registers with valid data", async ({ page }) => {
    await page.goto("/register");
    await expect(
      page.getByRole("heading", { name: "Create an account" }),
    ).toBeVisible();
    await page.getByTestId("auth-username").fill(uniqueUsername());
    await page.getByTestId("auth-email").fill(uniqueEmail());
    await page.getByTestId("auth-password").fill("password");
    await page.getByTestId("register-confirm-password").fill("password");
    await page.getByText("A colleague recommended it").click();
    await page.getByTestId("register-source-friend").check();
    await page.getByText("I agree to the terms of use").click();
    await page.getByTestId("register-terms").check();
    await page.getByTestId("auth-submit").click();
    await expect(page.getByTestId("nav-profile")).toBeVisible();
  });
  test("user tries to register with already existing email", async ({
    page,
  }) => {
    await page.goto("/register");
    await expect(
      page.getByRole("heading", { name: "Create an account" }),
    ).toBeVisible();
    await page.getByTestId("auth-username").fill(uniqueUsername());
    await page.getByTestId("auth-email").fill("olena@example.com");
    await page.getByTestId("auth-password").fill("password");
    await page.getByTestId("register-confirm-password").fill("password");
    await page.getByText("A colleague recommended it").click();
    await page.getByTestId("register-source-friend").check();
    await page.getByText("I agree to the terms of use").click();
    await page.getByTestId("register-terms").check();
    await page.getByTestId("auth-submit").click();
    await expect(page.getByText("body email або username")).toBeVisible();
  });
  test("user tries to register with missing confirm password", async ({
    page,
  }) => {
    await page.goto("/register");
    await expect(
      page.getByRole("heading", { name: "Create an account" }),
    ).toBeVisible();
    await page.getByTestId("auth-username").fill(uniqueUsername());
    await page.getByTestId("auth-email").fill(uniqueEmail());
    await page.getByText("A colleague recommended it").click();
    await page.getByTestId("register-source-friend").check();
    await page.getByText("I agree to the terms of use").click();
    await page.getByTestId("register-terms").check();
    await page.getByTestId("auth-submit").click();
    await expect(
      page.getByText("password пароль має містити щонайменше 6 символів"),
    ).toBeVisible();
  });
});

test.describe("Login", { tag: "@auth" }, () => {
  test("user logs in with valid credentials", async ({ page }) => {
    await page.goto("/login");
    await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible();
    await page.getByTestId("auth-email").fill("olena@example.com");
    await page.getByTestId("auth-password").fill("password");
    await page.getByTestId("auth-submit").click();
    await expect(page.getByTestId("nav-profile")).toBeVisible();
  });
  test("user logs in with invalid password", async ({ page }) => {
    await page.goto("/login");
    await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible();
    await page.getByTestId("auth-email").fill("olena@example.com");
    await page.getByTestId("auth-password").fill("qwer123");
    await page.getByTestId("auth-submit").click();
    await expect(page.getByText("email or password неправильні")).toBeVisible();
  });
  test("user logs in with non-existent account", async ({ page }) => {
    await page.goto("/login");
    await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible();
    await page.getByTestId("auth-email").fill("qwer123@example.com");
    await page.getByTestId("auth-password").fill("password");
    await page.getByTestId("auth-submit").click();
    await expect(page.getByText("email or password неправильні")).toBeVisible();
  });
});
