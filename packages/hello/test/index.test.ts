import { expect, test } from "bun:test";
import { hello } from "../src/index";

test("says hello", () => {
  expect(hello("Ada")).toBe("Hello, Ada.");
});

test("uses another greeting if given one", () => {
  expect(hello("Ada", "Good morning")).toBe("Good morning, Ada.");
});
