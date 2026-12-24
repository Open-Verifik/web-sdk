import { readableOcrFields } from "./ocr-fields.util";

describe("readableOcrFields", () => {
	it("leaves out our own check results and every object value", () => {
		const fields = readableOcrFields({
			barcodeValidation: { verdict: "unreadable" },
			documentClassification: { isMatch: true },
			firstName: "ANA",
			somethingNew: { nested: true },
		});

		expect(fields).toEqual([{ key: "firstName", value: "ANA" }]);
	});

	it("drops empty values, joins lists and hides the ending of a demo document number", () => {
		const fields = readableOcrFields({ categories: ["A2", "B1"], documentNumber: "123|ab12cd34", lastName: " ", mrz: null });

		expect(fields).toEqual([
			{ key: "categories", value: "A2, B1" },
			{ key: "documentNumber", value: "123" },
		]);
	});

	it("does not change the extraction it was given", () => {
		const extraction = Object.freeze({ firstName: "ANA" });

		expect(() => readableOcrFields(extraction)).not.toThrow();
	});
});
