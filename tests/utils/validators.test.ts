// UNIT TESING


import { expect, test } from "vitest";
import { validateLength, validateSearchTerm } from "../../src/utils/validators";

test("validateLength for number should return true", () => {
  expect(validateLength("1")).toBe(true);
});

test("validateLength for letters longer than 2 characters should return true", () => {
  expect(validateLength("abc")).toBe(true);
});

test("validateLength for letters 2 characters or shorter should return false", () => {
  expect(validateLength("ab")).toBe(false);
});

test("validateSearchTerm for string with only letters should return true", () => {
  expect(validateSearchTerm("abcd")).toBe(true);
});

test("validateSearchTerm for string with only numbers should return true", () => {
  expect(validateSearchTerm("123")).toBe(true);
});

test("validateSearchTerm for string with special characters should return false", () => {
  expect(validateSearchTerm("abc@123")).toBe(false);
});

test("validateSearchTerm with a mix of letters and numbers should return false", () => {
 expect(validateSearchTerm("abc123")).toBe(false);
});