import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { TranslocoService } from "@ngneat/transloco";
import { catchError, combineLatest, of, Subject, take, takeUntil } from "rxjs";

import { parseOptionalSdkField, parseVerifyEntry, sdkTokenSchema } from "app/core/validation";
import { SmartLinkRuntimeService } from "../smart-link/smart-link-runtime.service";
import { VerifyBusinessSessionService } from "../verify-business/verify-business-session.service";
import { BusinessScreen } from "../verify-business/verify-business.types";
import { CompanyAction, CompanyDraft, CompanyScreen, emptyCompany, nextCompanyScreen } from "./company-flow";
import { CompanyPageComponent } from "./company-page.component";
import { acceptedCountries, draftFrom, profileFrom } from "./company-profile";

/** The steps that only today's pages have for now. */
const ON_TODAYS_PAGES = new Set<BusinessScreen>(["documents", "representatives", "review", "submitted"]);

/** The new company step on today's engine: `/company/:projectId`. The next steps open on today's pages. */
@Component({
	selector: "verify-company",
	standalone: true,
	imports: [CompanyPageComponent],
	providers: [VerifyBusinessSessionService],
	template: `
		<company-page
			[busy]="session.busy"
			[canLookUp]="false"
			[color]="session.rawBranding['buttonColor']"
			[countries]="countries"
			[draft]="draft"
			[error]="session.error || ''"
			[project]="project"
			[screen]="screen"
			[textColor]="session.rawBranding['buttonTextColor']"
			(acted)="act($event)"
		></company-page>
	`,
})
export class VerifyCompanyComponent implements OnInit, OnDestroy {
	countries: string[] = [];
	draft: CompanyDraft = emptyCompany();
	screen: CompanyScreen = "opening";

	readonly session = inject(VerifyBusinessSessionService);

	private readonly _changes = inject(ChangeDetectorRef);
	private readonly _destroyed = new Subject<void>();
	private _isLeaving = false;
	private readonly _route = inject(ActivatedRoute);
	private readonly _router = inject(Router);
	private readonly _smartLink = inject(SmartLinkRuntimeService, { optional: true });

	private readonly _transloco = inject(TranslocoService);

	get project(): string {
		return this.session.project?.name?.trim() || "";
	}

	ngOnInit(): void {
		this.session.changed.pipe(takeUntil(this._destroyed)).subscribe(() => this._follow());

		combineLatest([this._route.paramMap, this._route.queryParamMap])
			.pipe(takeUntil(this._destroyed))
			.subscribe(([params, query]) => {
				const entry = parseVerifyEntry({
					projectId: params.get("projectId") || "",
					smartLink: query.get("smartLink"),
					smartLinkSession: query.get("smartLinkSession"),
					smartLinkToken: query.get("smartLinkToken"),
					style: query.get("style"),
					t: query.get("t"),
					token: query.get("token"),
				});

				if (!entry.success) {
					this.screen = "linkOver";
					return;
				}

				const { projectId, smartLink, smartLinkToken, token } = entry.data;

				if (smartLink) {
					const link = new URLSearchParams({ smartLink, ...(smartLinkToken ? { smartLinkToken } : {}) });

					this._smartLink?.captureFromUrl(`?${link}`);
				}

				this.session.open(projectId, parseOptionalSdkField(sdkTokenSchema, history.state?.kybRedeemedToken) || token || undefined);
			});
	}

	ngOnDestroy(): void {
		this._destroyed.next();
		this._destroyed.complete();
	}

	act(action: CompanyAction): void {
		if (this.screen === "cannotOpen") {
			this.session.retry();
			return;
		}
		if (this.screen === "contact" && action === "next") {
			this.session.saveCompany(profileFrom(this.draft, this.session.company)).pipe(takeUntil(this._destroyed)).subscribe();
			return;
		}

		this.session.error = null;
		this.screen = nextCompanyScreen(this.screen, action, null, false);
	}

	/** Shows what the session is doing. The company's own screens stay where the person left them. */
	private _follow(): void {
		const { screen } = this.session;

		if (ON_TODAYS_PAGES.has(screen)) this._goOn();
		else if (screen === "loading") this.screen = "opening";
		else if (screen === "upgrade") this._show("unavailable");
		else if (screen === "error") this._show(this.session.canRetry ? "cannotOpen" : "linkOver");
		else if (this.screen === "opening") this._start();

		this._changes.detectChanges();
	}

	private _start(): void {
		const { project, projectFlow } = this.session;

		this.countries = acceptedCountries(
			projectFlow?.business?.documentTypes?.map((type) => type?.country),
			project?.allowedCountries,
		);
		this.draft = draftFrom(this.session.company);
		this._show("start");
	}

	/** Waits for the texts in the project's language, so the page never starts in another one. */
	private _show(screen: CompanyScreen): void {
		const opened = this.session.screen;

		this._transloco
			.load(this._transloco.getActiveLang())
			.pipe(
				take(1),
				catchError(() => of(null)),
				takeUntil(this._destroyed),
			)
			.subscribe(() => {
				if (this.session.screen !== opened) return;

				this.screen = screen;
				this._changes.detectChanges();
			});
	}

	private _goOn(): void {
		if (this._isLeaving) return;

		this._isLeaving = true;
		this.screen = "opening";
		void this._router.navigate(["/verify-business", this.session.projectId], {
			queryParams: { token: null },
			queryParamsHandling: "merge",
			replaceUrl: true,
			state: { kybRedeemedToken: this.session.token },
		});
	}
}
