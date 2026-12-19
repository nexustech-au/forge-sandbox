import { expect, test } from "bun:test";
import { slug } from "../src/slug";

test("joins words with hyphens", () => {
  expect(slug("Fix the Banner, again!")).toBe("fix-the-banner-again");
});

test("keeps accented letters as their base letter", () => {
  expect(slug("Crème brûlée")).toBe("creme-brulee");
  expect(slug("Ångström Señor Façade")).toBe("angstrom-senor-facade");
});

test("handles precomposed and combining accents alike", () => {
  expect(slug("Cre\u0300me")).toBe("creme");
  expect(slug("Cr\u00e8me")).toBe("creme");
});

test("titles without accents are unchanged", () => {
  expect(slug("  Add 2 new APIs -- now  ")).toBe("add-2-new-apis-now");
  expect(slug("日本語 title")).toBe("title");
});

test("limits the length", () => {
  expect(slug("a".repeat(60))).toBe("a".repeat(40));
});

test("never ends in a hyphen when cut at a word break", () => {
  expect(slug("one two three", 4)).toBe("one");
  expect(slug("one two", 7)).toBe("one-two");
});
