import { expect, test } from "bun:test";
import { slug } from "../src/slug";

test("joins words with hyphens", () => {
  expect(slug("Fix the Banner, again!")).toBe("fix-the-banner-again");
});
