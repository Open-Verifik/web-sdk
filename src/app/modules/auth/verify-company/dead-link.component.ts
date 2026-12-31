import { CommonModule } from "@angular/common";
import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { Component, inject, OnDestroy, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { TranslocoModule, TranslocoService } from "@ngneat/transloco";
import { Subject, takeUntil } from "rxjs";

import { environment } from "environments/environment";
import { Project } from "app/core/classes/project.class";
import { PasswordlessService } from "../passwordless.service";
import { forgetBusinessToken } from "../verify-business/verify-business-session.service";
import { pictureOf } from "./company-scene";
import { CompanyShellComponent } from "./company-shell.component";
import { DeadLink, PersonAction, PersonScreen } from "./person-flow";
import { PersonPageComponent } from "./person-page.component";

/** Where a link leads once it ran out or a newer one replaced it, a person's or the company's: `/company/link/:projectId`. */
@Component({
	selector: "dead-link",
	standalone: true,
	host: { style: "display: block; width: 100%" },
	imports: [CommonModule, CompanyShellComponent, PersonPageComponent, TranslocoModule],
	template: `
		<company-shell
			*ngIf="isReady"
			[backgroundStyle]="project?.branding?.backgroundStyle || null"
			[color]="project?.branding?.buttonColor || null"
			[picture]="picture"
			[project]="project?.name || ''"
			[sub]="
				(isCompanys
					? 'company.end.expired.asideSub'
					: screen === 'expired' || screen === 'renewed'
						? 'company.person.aside.open'
						: 'company.person.aside.ownerSub'
				) | transloco
			"
			[textColor]="project?.branding?.buttonTextColor || null"
			[title]="(isCompanys ? 'company.end.expired.aside' : 'company.person.aside.owner') | transloco"
		>
			<person-page
				[busy]="isBusy"
				[canStartOver]="!!token"
				[channel]="link?.channel || 'email'"
				[error]="error"
				[expiredAt]="link?.expiredAt || ''"
				[project]="project?.name || ''"
				[screen]="screen"
				[sentTo]="sentTo"
				(acted)="act($event)"
			></person-page>
		</company-shell>
	`,
})
export class DeadLinkComponent implements OnInit, OnDestroy {
	error = "";
	isBusy = false;
	isReady = false;
	readonly link: DeadLink | null = history.state?.deadLink || null;
	project: Project | null = null;
	/** The company's saved session, once it ran out. */
	readonly token: string = history.state?.token || "";
	readonly isCompanys = !!this.token || !!this.link?.isCompanys;
	sentTo = this.link?.sentTo || "";
	screen: PersonScreen = this.token || this.link?.canRenew ? "expired" : this.link?.sentTo ? "linkOver" : "replaced";

	private readonly _code: string = history.state?.code || "";
	private readonly _gone = new Subject<void>();
	private readonly _http = inject(HttpClient);
	private readonly _passwordless = inject(PasswordlessService);
	private readonly _route = inject(ActivatedRoute);
	private readonly _router = inject(Router);
	private readonly _transloco = inject(TranslocoService);

	ngOnInit(): void {
		this._passwordless
			.requestProject(this._route.snapshot.paramMap.get("projectId") || "", "onboarding")
			.pipe(takeUntil(this._gone))
			.subscribe({
				// Without the project the page still says what happened.
				error: () => (this.isReady = true),
				next: ({ data }) => {
					const languages = this._transloco.getAvailableLangs() as { id: string }[];

					this.project = new Project({ ...data, type: "onboarding" });
					if (languages.some(({ id }) => id === data?.defaultLanguage)) this._transloco.setActiveLang(data.defaultLanguage);
					this.isReady = true;
				},
			});
	}

	ngOnDestroy(): void {
		this._gone.next();
		this._gone.complete();
	}

	get picture(): string {
		return pictureOf(this.project?.branding);
	}

	act(action: PersonAction): void {
		if (action.do === "another") this._startOver();
		if (action.do !== "renew") return;

		this.error = "";
		this.isBusy = true;
		this._http
			.post<{ data?: { sentTo?: string } }>(
				`${environment.apiUrl}/v2/business-registrations/${this.token ? "session/link" : "short-link/renew"}`,
				this.token
					? { language: this._transloco.getActiveLang(), origin: window.location.origin, token: this.token }
					: { code: this._code },
			)
			.pipe(takeUntil(this._gone))
			.subscribe({
				error: ({ status }: HttpErrorResponse) => {
					this.isBusy = false;
					if (status === 429) {
						this.error = "company.end.later.tooSoon";
						return;
					}
					// There is no file to go back to, or no address to write to.
					if (this.token && status < 500 && status > 0) {
						this._startOver();
						return;
					}
					// Someone already asked for the new one, maybe in another tab.
					if (status === 401) this.screen = "replaced";
					else if (status === 404 || status === 409) this.screen = "linkOver";
					else this.error = "company.person.expired.failed";
				},
				next: ({ data }) => {
					this.isBusy = false;
					this.sentTo = data?.sentTo || this.sentTo;
					this.screen = "renewed";
				},
			});
	}

	/** Leaves the old file as it is and opens a new one. */
	private _startOver(): void {
		const projectId = this._route.snapshot.paramMap.get("projectId") || "";

		forgetBusinessToken(projectId);
		void this._router.navigate(["/company", projectId], { replaceUrl: true });
	}
}
