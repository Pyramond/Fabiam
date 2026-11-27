import { expect, test, describe } from "vitest";
import { slugify } from "./slugify";

describe("Correct slugs", () => {
  test("Normal string", () => {
    expect(slugify("Amazing diagram")).toBe("amazing-diagram");
  });

  test("Difficult string", () => {
    expect(slugify("-helloMrDiagràm,")).toBe("hellomrdiagram");
  });

  test("Empty string", () => {
    expect(slugify("")).toBe("");
  });

  test("Comma string", () => {
    expect(slugify("The,AmaZING;DIAGRAM")).toBe("the-amazing-diagram");
  });
});
