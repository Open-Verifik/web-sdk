import { TestBed } from "@angular/core/testing";
import { ActivatedRoute, Router } from "@angular/router";
import { TranslocoService } from "@ngneat/transloco";
import { of, Subject } from "rxjs";

import { SmartLinkRuntimeService } from "../smart-link/smart-link-runtime.service";
import { VerifyBusinessSessionService } from "../verify-business/verify-business-session.service";
import { CompanyLookup, RegistryCompany } from "../verify-business/verify-business.types";
import { emptyCompany } from "./company-flow";
import { VerifyCompanyComponent } from "./verify-company.component";

const LUNA: RegistryCompany = {
	address: "Calle 1",
	city: "Cali",
	isActive: true,
	legalForm: "SAS",
	name: "LUNA SAS",
	representatives: ["Ana"],
};

describe("company lookup", () => {
	let answer: Subject<CompanyLookup>;
	let page: VerifyCompanyComponent;
	let session: any;

	const ask = () => {
		page.screen = "country";
		page.act("next");
		page.draft.taxNumber = "900123456";
		page.act("next");
	};
	const reply = (kind: CompanyLookup["answer"], company: RegistryCompany | null = null) => answer.next({ answer: kind, company });

	beforeEach(() => {
		answer = new Subject();
		session = {
			canLookUp: jasmine.createSpy().and.returnValue(of(true)),
			error: null,
			flowPolicy: {},
			lookUpCompany: jasmine.createSpy().and.callFake(() => answer),
			rawBranding: {},
		};
		TestBed.configureTestingModule({
			imports: [VerifyCompanyComponent],
			providers: [
				{ provide: ActivatedRoute, useValue: {} },
				{ provide: Router, useValue: {} },
				{ provide: SmartLinkRuntimeService, useValue: null },
				{ provide: TranslocoService, useValue: { translate: (key: string) => key } },
			],
		}).overrideComponent(VerifyCompanyComponent, {
			set: { imports: [], providers: [{ provide: VerifyBusinessSessionService, useValue: session }], template: "" },
		});
		page = TestBed.createComponent(VerifyCompanyComponent).componentInstance;
		page.draft = { ...emptyCompany(), country: "CO", email: "hola@luna.example" };
	});

	it("fills the company in and gives it its seal", () => {
		ask();
		expect(page.screen).toBe("lookup");
		reply("found", LUNA);
		expect([page.screen, page.draft.name, page.draft.representative, page.seenRegistry]).toEqual(["found", "LUNA SAS", "Ana", "found"]);
	});

	it("doesn't give the seal to a closed company or to another name", () => {
		ask();
		reply("found", { ...LUNA, isActive: false });
		expect(page.seenRegistry).toBe("noAnswer");

		page.act("notMine");
		ask();
		reply("found", LUNA);
		page.act("fix");
		page.draft.name = "OTRA SAS";
		expect(page.seenRegistry).toBe("noAnswer");
		page.act("back");
		expect([page.screen, page.draft.name, page.seenRegistry]).toEqual(["found", "LUNA SAS", "found"]);
	});

	it("tells a company that isn't there from a registry that doesn't answer", () => {
		ask();
		reply("notFound");
		expect(page.screen).toBe("notFound");
		page.act("notMine");
		page.act("next");
		reply("noAnswer");
		expect(page.screen).toBe("noAnswer");
		page.act("retry");
		expect(session.lookUpCompany).toHaveBeenCalledTimes(3);
	});

	it("sends a mistyped number back to its question", () => {
		ask();
		reply("invalid");
		expect([page.screen, session.error]).toEqual(["taxNumber", "verifyBusiness.errTaxId"]);
	});

	it("goes to the form without asking when the country isn't covered", () => {
		session.canLookUp.and.returnValue(of(false));
		ask();
		expect(page.screen).toBe("byHand");
		expect(session.lookUpCompany).not.toHaveBeenCalled();
	});

	it("ignores an answer that comes after the person went back, and forgets the last company", () => {
		ask();
		page.act("back");
		reply("found", LUNA);
		expect([page.screen, page.draft.name]).toEqual(["taxNumber", ""]);

		page.act("next");
		reply("found", LUNA);
		page.act("notMine");
		expect([page.draft.name, page.draft.email, page.seenRegistry]).toEqual(["", "hola@luna.example", null]);
	});
});
