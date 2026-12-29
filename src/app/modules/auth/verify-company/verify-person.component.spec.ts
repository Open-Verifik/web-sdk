import { HttpClientTestingModule, HttpTestingController } from "@angular/common/http/testing";
import { TestBed } from "@angular/core/testing";
import { ActivatedRoute, convertToParamMap, Router } from "@angular/router";
import { TranslocoService } from "@ngneat/transloco";
import { Subject } from "rxjs";

import { VerifyPersonComponent } from "./verify-person.component";

describe("a person's own page", () => {
	let api: HttpTestingController;
	let page: VerifyPersonComponent;
	let router: jasmine.SpyObj<Router>;
	let session: any;

	const open = (person: object, state: object = {}) => {
		history.replaceState({ kybRedeemedToken: "tok", ...state }, "");
		page = TestBed.createComponent(VerifyPersonComponent).componentInstance;
		session = {
			agree: jasmine.createSpy("agree").and.callFake(() => {
				session.screen = "ready";
				session.changed.next();
			}),
			changed: new Subject<void>(),
			registration: { status: "ONGOING" },
			repContext: { fullName: "Diego Salas", share: 25, ...person },
			screen: "ready",
			selectLanguage: jasmine.createSpy("selectLanguage"),
			token: "tok",
		};
		page.engine = { session } as any;
		session.changed.next();
	};
	const saves = () => api.expectOne(({ url }) => url.endsWith("/rep-kyc/tok/answer"));

	beforeEach(() => {
		router = jasmine.createSpyObj<Router>("Router", ["navigate"]);
		TestBed.configureTestingModule({
			imports: [VerifyPersonComponent, HttpClientTestingModule],
			providers: [
				{
					provide: ActivatedRoute,
					useValue: { snapshot: { paramMap: convertToParamMap({ projectId: "p" }), queryParamMap: convertToParamMap({}) } },
				},
				{ provide: Router, useValue: router },
				{ provide: TranslocoService, useValue: {} },
			],
		}).overrideComponent(VerifyPersonComponent, { set: { imports: [], template: "" } });
		api = TestBed.inject(HttpTestingController);
	});

	afterEach(() => {
		api.verify();
		history.replaceState(null, "");
	});

	it("stops the engine from leaving for the project's own page before anything changes", () => {
		history.replaceState({ kybRedeemedToken: "tok" }, "");
		page = TestBed.createComponent(VerifyPersonComponent).componentInstance;
		session = { changed: new Subject<void>(), selectLanguage: () => undefined };
		page.engine = { session } as any;

		expect(session.hasReturnTo).toBeTrue();
	});

	it("never reaches an owner's camera before their share and their consent", () => {
		open({});
		expect(page.screen).toBe("start");
		page.act({ do: "next" });
		expect(page.screen).toBe("share");
		page.act({ do: "next" });
		expect(page.screen).toBe("share");
		saves().flush({ data: { ownAnswer: { answer: "confirmed", companyShare: 25 } } });
		expect([page.screen, page.confirmedShare]).toEqual(["you", 25]);
		expect(session.agree).not.toHaveBeenCalled();

		page.act({ do: "agree" });
		expect(session.agree).toHaveBeenCalledTimes(1);
		expect(page.screen).toBeNull();
	});

	it("keeps the person where they are when their answer isn't saved", () => {
		open({});
		page.act({ do: "stranger" });
		page.act({ answer: "fraud", do: "deny" });
		saves().flush({}, { status: 500, statusText: "Error" });
		expect([page.screen, page.error, page.isBusy]).toEqual(["stranger", "verifyBusiness.errNotSaved", false]);

		page.act({ answer: "fraud", do: "deny" });
		const saving = saves();

		expect(saving.request.body).toEqual({ answer: "fraud" });
		saving.flush({ data: { ownAnswer: { answer: "fraud" } } });
		expect(page.screen).toBe("told");
	});

	it("takes whoever fills the company in back to its file", () => {
		jasmine.clock().install();
		open(
			{ isPrimary: true },
			{ company: { language: "es", representative: "Ana", seals: { company: "done" }, sheets: [], token: "company" } },
		);
		expect(page.screen).toBe("you");
		expect(session.selectLanguage).toHaveBeenCalledOnceWith("es");
		page.act({ do: "agree" });
		Object.assign(session, { registration: { status: "COMPLETED" }, screen: "submitted" });
		session.changed.next();
		session.changed.next();
		expect(page.seals).toEqual({ company: "done", you: "done" });
		jasmine.clock().tick(5000);
		jasmine.clock().uninstall();
		expect(router.navigate).toHaveBeenCalledOnceWith(["/company", "p"], { replaceUrl: true, state: { kybRedeemedToken: "company" } });
	});
});
