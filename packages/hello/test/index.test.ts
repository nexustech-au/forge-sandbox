import { expect, test } from "bun:test";
import { hello } from "../src/index";

test("says hello", () => {
  expect(hello("Ada")).toBe("Hello, Ada.");
});
