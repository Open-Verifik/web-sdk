import { AuthMfaStepComponent } from "./mfa-step.component";

describe("AuthMfaStepComponent code boxes", () => {
	const type = (value: string) => {
		const step = new AuthMfaStepComponent({} as any, {} as any, { markForCheck: () => undefined } as any);
		const field = document.createElement("input");

		field.value = value;
		step.typeCode(field);

		return { step, field };
	};

	it("keeps the six digits of a code pasted with spaces", () => {
		const { step, field } = type("123 456");

		expect(step.codeInput).toBe("123456");
		expect(field.value).toBe("123456");
		expect(step.canSubmitCode).toBeTrue();
	});

	it("drops letters and waits for the sixth digit", () => {
		const { step } = type("12a45");

		expect(step.codeInput).toBe("1245");
		expect(step.canSubmitCode).toBeFalse();
	});
});
