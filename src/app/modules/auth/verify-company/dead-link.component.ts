import { CommonModule } from "@angular/common";
import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { Component, inject, OnDestroy, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { TranslocoModule, TranslocoService } from "@ngneat/transloco";
import { Subject, takeUntil } from "rxjs";

import { environment } from "environments/environment";
import { Project } from "app/core/classes/project.class";
import { PasswordlessService } from "../passwordless.service";
import { CompanyShellComponent } from "./company-shell.component";
import { DeadLink, PersonAction, PersonScreen } from "./person-flow";
import { PersonPageComponent } from "./person-page.component";

/** Where a person's link leads once it ran out or a newer one replaced it: `/company/link/:projectId`. */
@Component({
	selector: "dead-link",
	standalone: true,
	host: { style: "display: block; width: 100%" },
	imports: [CommonModule, CompanyShellComponent, PersonPageComponent, TranslocoModule],
	template: `
		<company-shell
			*ngIf="isReady"
			[color]="project?.branding?.buttonColor || null"
			[project]="project?.name || ''"
			[sub]="
				(screen === 'expired' || screen === 'renewed' ? 'company.person.aside.open' : 'company.person.aside.ownerSub') | transloco
			"
			[textColor]="project?.branding?.buttonTextColor || null"
			[title]="'company.person.aside.owner' | transloco"
		>
			<person-page
				[busy]="isBusy"
				[channel]="link?.channel || 'email'"
				[error]="error"
				[expiredAt]="link?.expiredAt || ''"
				[project]="project?.name || ''"
				[screen]="screen"
				[sentTo]="link?.sentTo || ''"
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
	screen: PersonScreen = this.link?.canRenew ? "expired" : this.link?.sentTo ? "linkOver" : "replaced";

	private readonly _code: string = history.state?.code || "";
	private readonly _gone = new Subject<void>();
	private readonly _http = inject(HttpClient);
	private readonly _passwordless = inject(PasswordlessService);
	private readonly _route = inject(ActivatedRoute);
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

	act(action: PersonAction): void {
		if (action.do !== "renew") return;

		this.error = "";
		this.isBusy = true;
		this._http
			.post(`${environment.apiUrl}/v2/business-registrations/short-link/renew`, { code: this._code })
			.pipe(takeUntil(this._gone))
			.subscribe({
				error: ({ status }: HttpErrorResponse) => {
					this.isBusy = false;
					// Someone already asked for the new one, maybe in another tab.
					if (status === 401) this.screen = "replaced";
					else if (status === 404 || status === 409) this.screen = "linkOver";
					else this.error = "company.person.expired.failed";
				},
				next: () => {
					this.isBusy = false;
					this.screen = "renewed";
				},
			});
	}
}
