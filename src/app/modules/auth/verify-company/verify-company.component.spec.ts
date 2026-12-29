import { TestBed } from "@angular/core/testing";
import { ActivatedRoute, convertToParamMap, Router } from "@angular/router";
import { TranslocoService } from "@ngneat/transloco";
import { of, Subject, throwError } from "rxjs";

import { SmartLinkRuntimeService } from "../smart-link/smart-link-runtime.service";
import { VerifyBusinessSessionService } from "../verify-business/verify-business-session.service";
import { CompanyLookup, RegistryCompany } from "../verify-business/verify-business.types";
import { emptyCompany } from "./company-flow";
import { FinishLater } from "./finish-later";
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
			set: { imports: [], providers: [FinishLater, { provide: VerifyBusinessSessionService, useValue: session }], template: "" },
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

	it("waits for a slow answer about the country instead of skipping the registry", () => {
		for (const [covered, screen, lookups] of [[true, "lookup", 1], [false, "byHand", 1]] as const) {
			const coverage = new Subject<boolean>();

			session.canLookUp.and.returnValue(coverage);
			ask();
			expect(page.screen).toBe("lookup");
			coverage.next(covered);
			expect(page.screen).toBe(screen);
			expect(session.lookUpCompany).toHaveBeenCalledTimes(lookups);
		}
	});

	it("looks nothing up when the person went back or changed country before that answer", () => {
		const [colombia, peru] = [new Subject<boolean>(), new Subject<boolean>()];

		session.canLookUp.and.returnValues(colombia, peru);
		ask();
		page.act("back");
		expect(page.screen).toBe("taxNumber");
		page.act("back");
		page.draft.country = "PE";
		page.act("next");
		colombia.next(true);
		expect([page.screen, page.canLookUp]).toEqual(["taxNumber", false]);
		peru.next(true);
		expect(page.canLookUp).toBeTrue();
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

describe("the end of the company flow", () => {
	let navigate: jasmine.Spy;
	let page: VerifyCompanyComponent;
	let session: any;

	const tick = () => new Promise((done) => setTimeout(done));
	const open = async (more = {}) => {
		Object.assign(session, more);
		page.ngOnInit();
		session.changed.next();
		await tick();
	};

	beforeEach(() => {
		navigate = jasmine.createSpy().and.resolveTo(true);
		session = {
			apiDocumentSlots: [{ category: "business_document", documentType: "DEED", required: true, title: "Deed" }],
			canProceedFromStep: () => true,
			changed: new Subject<void>(),
			company: { address: {}, country: "CO", email: "hola@luna.example", legalName: "LUNA SAS", taxId: "900123456" },
			documents: [{ category: "business_document", documentType: "DEED", status: "PENDING" }],
			dossierStatus: "ONGOING",
			error: null,
			flowPolicy: {},
			missingDocumentNotes: [],
			open: jasmine.createSpy(),
			projectId: "p1",
			rawBranding: {},
			readFlowConfig: () => of(null),
			representatives: [],
			requestedDocuments: [],
			screen: "documents",
			sendLink: jasmine.createSpy().and.returnValue(of({ openUntil: "2027-01-04", sentTo: "h•••@luna.example" })),
			startOver: jasmine.createSpy(),
			startPollingRepKyc: jasmine.createSpy(),
			stopPolling: jasmine.createSpy(),
			submitRegistration: jasmine.createSpy().and.callFake(() => {
				Object.assign(session, { dossierStatus: "PENDING_REPRESENTATIVES", sentAt: "2026-12-28" });
				return of(true);
			}),
		};
		TestBed.configureTestingModule({
			imports: [VerifyCompanyComponent],
			providers: [
				{
					provide: ActivatedRoute,
					useValue: {
						paramMap: of(convertToParamMap({ projectId: "65a000000000000000000001" })),
						queryParamMap: of(convertToParamMap({})),
					},
				},
				{ provide: Router, useValue: { navigate } },
				{ provide: SmartLinkRuntimeService, useValue: null },
				{
					provide: TranslocoService,
					useValue: { getActiveLang: () => "es", load: () => of({}), translate: (key: string) => key },
				},
			],
		}).overrideComponent(VerifyCompanyComponent, {
			set: { imports: [], providers: [FinishLater, { provide: VerifyBusinessSessionService, useValue: session }], template: "" },
		});
		page = TestBed.createComponent(VerifyCompanyComponent).componentInstance;
	});

	it("greets whoever comes back, and sends the file once they check it", async () => {
		await open();
		expect(page.ending).toBe("welcome");

		await page.actOnEnding({ do: "goOn" });
		expect(page.ending).toBe("review");

		await page.actOnEnding({ do: "send" });
		expect(session.submitRegistration).toHaveBeenCalledTimes(1);
		expect(page.ending as string).toBe("inReview");
	});

	it("goes on with what is missing", async () => {
		await open({ documents: [] });
		await page.actOnEnding({ do: "goOn" });
		expect([page.ending, page.isInPapers]).toEqual([null, true]);
	});

	it("changes one part and comes back to the last look", async () => {
		await open();
		await page.actOnEnding({ do: "open", part: "papers" });
		expect([page.ending, page.isInPapers, page.isReviewing]).toEqual([null, true, true]);
		await page.actOnPapers({ do: "next" });
		expect(page.ending as string | null).toBe("review");
	});

	it("drops the changes to the company when going back", async () => {
		await open();
		await page.actOnEnding({ do: "open", part: "company" });
		page.draft.name = "OTRA SAS";
		page.act("back");
		expect([page.ending, page.draft.name]).toEqual(["review", "LUNA SAS"]);
	});

	it("shows the server's answer", async () => {
		await open({ dossierStatus: "COMPLETED", sentAt: "2026-12-28" });
		expect(page.ending).toBe("approved");
		session.dossierStatus = "FAILED";
		expect(page.outcome).toBe("declined");
	});

	it("asks for the paper the reviewer wants, then for one more look", async () => {
		const ask = { category: "other", documentType: "SHAREHOLDER_LIST", reason: "" };

		await open({ dossierStatus: "CHANGES_REQUESTED", requestedDocuments: [ask], sentAt: "2026-12-28" });
		expect([page.ending, page.asked.map(({ code }) => code)]).toEqual(["changes", ["SHAREHOLDER_LIST"]]);

		await page.actOnEnding({ do: "fix" });
		expect([page.isInPapers, page.papersStep.paper?.code]).toEqual([true, "SHAREHOLDER_LIST"]);
	});

	it("emails the link to come back, and says when it was too soon for another", async () => {
		await open();
		await page.actOnEnding({ do: "later" });
		await page.actOnEnding({ do: "link" });
		expect([page.ending, page.sentTo]).toEqual(["saved", "h•••@luna.example"]);

		session.sendLink.and.returnValue(throwError(() => ({ status: 429 })));
		await page.actOnEnding({ do: "later" });
		await page.actOnEnding({ do: "link" });
		expect([page.ending, page.endingError]).toEqual(["later", "company.end.later.tooSoon"]);
	});

	it("offers a new link when the saved session ran out", async () => {
		await open({ expiredToken: "old" });
		expect(navigate).toHaveBeenCalledOnceWith(["/company/link", "p1"], { replaceUrl: true, state: { token: "old" } });
	});
});
