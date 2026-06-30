import { test, expect } from "@playwright/test";

test("Test1", async ({ page }) => {
  console.log("Starting Test1");

  console.log("Step 1: Set value of a");
  let a = 10;
  console.log(`a = ${a}`);

  console.log("Step 2: Set value of b");
  let b = 20;
  console.log(`b = ${b}`);

  console.log("Step 3: Verify a + b is 30");
  console.log(`a + b = ${a + b}`);
  expect(a + b).toBe(30);

  console.log("Test1 completed successfully");
});

test("Test2", async ({ page }) => {
  console.log("Starting Test2");

  console.log("Step 1: Set value of a");
  let a = 10;
  console.log(`a = ${a}`);

  console.log("Step 2: Set value of b");
  let b = 20;
  console.log(`b = ${b}`);

  console.log("Step 3: Verify a > 20 is false");
  console.log(`a > 20 = ${a > 20}`);
  expect(a > 20).toBeFalsy();

  console.log("Test2 completed successfully");
});

test("Test3", async ({ page }) => {
  console.log("Starting Test3");

  console.log("Step 1: Set value of a");
  let a = 10;
  console.log(`a = ${a}`);

  console.log("Step 2: Set value of b");
  let b = 20;
  console.log(`b = ${b}`);

  console.log("Step 3: Verify a == 20 is true");
  console.log(`a == 20 = ${a == 20}`);
  expect(a == 20).toBeTruthy();

  console.log("Test3 completed successfully");
});
