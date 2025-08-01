import { describe, expect, it } from "vitest";
import { sum } from "./lib.js";

describe("sum", () => {
	it("adds two positive numbers", () => {
		expect(sum(1, 2)).toBe(3);
	});

	it("adds positive and negative numbers", () => {
		expect(sum(5, -2)).toBe(3);
	});

	it("adds two negative numbers", () => {
		expect(sum(-1, -2)).toBe(-3);
	});

	it("adds zero", () => {
		expect(sum(0, 0)).toBe(0);
		expect(sum(0, 5)).toBe(5);
		expect(sum(5, 0)).toBe(5);
	});
});
