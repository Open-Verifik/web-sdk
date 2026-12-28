import { correlation } from "./v4-same-side";

describe("v4 same side", () => {
	it("sees the same picture in another light", () => {
		expect(correlation([10, 80, 30, 200], [30, 100, 50, 220])).toBeCloseTo(1);
		expect(correlation([10, 80, 30, 200], [5, 40, 15, 100])).toBeCloseTo(1);
	});

	it("tells different pictures apart", () => {
		expect(correlation([10, 80, 30, 200], [200, 30, 80, 10])).toBeLessThan(0);
	});

	it("has no opinion about a blank picture", () => {
		expect(correlation([10, 10, 10, 10], [10, 80, 30, 200])).toBe(0);
	});
});
