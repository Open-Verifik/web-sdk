import { CommonModule } from "@angular/common";
import { Component, ElementRef, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TranslocoModule, TranslocoService } from "@ngneat/transloco";

import { ICONS } from "./company-art";
import { CompanyFileComponent } from "./company-file.component";
import { CompanyDraft, emptyCompany, FileSheet, SealKey, SealState } from "./company-flow";
import { CompanyShellComponent } from "./company-shell.component";
import { localeOf, nameOfCountry } from "./company-words";
import { EndingAction, EndingScreen, FilePart } from "./ending-flow";
import { PaperArtComponent } from "./paper-art.component";
import { Paper, splitName } from "./papers-flow";

/** The end of the company's file: the last look, the answer, and leaving to come back. It draws and asks; the parent decides. */
@Component({
	selector: "ending-page",
	standalone: true,
	imports: [CommonModule, CompanyFileComponent, CompanyShellComponent, FormsModule, PaperArtComponent, TranslocoModule],
	styleUrls: ["./company-body.scss", "./ending-page.component.scss"],
	templateUrl: "./ending-page.component.html",
})
export class EndingPageComponent implements OnChanges {
	/** The papers the reviewer wants. */
	@Input() asked: Paper[] = [];
	@Input() busy = false;
	/** There is somewhere to go when this is over. */
	@Input() canLeave = false;
	@Input() backgroundStyle: string | null = null;
	@Input() color: string | null = null;
	@Input() decidedAt = "";
	@Input() draft: CompanyDraft = emptyCompany();
	/** Already in words. */
	@Input() error = "";
	@Input() openUntil = "";
	@Input() parts: FilePart[] = [];
	/** Who still has to verify. */
	@Input() pending: string[] = [];
	@Input() picture = "";
	@Input() project = "";
	@Input() representative = "";
	@Input() screen: EndingScreen = "review";
	@Input() sentAt = "";
	@Input() sentTo = "";
	@Input() sheets: FileSheet[] = [];
	@Input() textColor: string | null = null;
	@Output() acted = new EventEmitter<EndingAction>();

	hasSworn = false;
	isTried = false;

	readonly icons = ICONS;

	private readonly _host: HTMLElement = inject(ElementRef).nativeElement;
	private readonly _transloco = inject(TranslocoService);

	get country(): string {
		return nameOfCountry(this.draft.country, this._transloco.getActiveLang());
	}

	get isMissingSomething(): boolean {
		return this.parts.some(({ isMissing }) => isMissing);
	}

	get seals(): Partial<Record<SealKey, SealState>> {
		const seals = Object.fromEntries(this.parts.map(({ key, state }) => [key, state])) as Partial<Record<SealKey, SealState>>;

		// The project accepted the company and its papers. Who verified is still what it was.
		return this.screen === "approved" ? { ...seals, company: "done", papers: "done" } : seals;
	}

	ngOnChanges(changes: SimpleChanges): void {
		if (!changes.screen) return;

		this.hasSworn = this.isTried = false;
		if (!changes.screen.firstChange) this._focus("h1");
	}

	dateOf(when: string, withTime = false): string {
		if (!when) return "";

		return new Intl.DateTimeFormat(localeOf(this._transloco.getActiveLang()), {
			dateStyle: "long",
			...(withTime ? { timeStyle: "short" as const } : {}),
		}).format(new Date(when));
	}

	nameOfPaper(paper: Paper): string {
		return splitName(paper.nameKey ? this._transloco.translate(paper.nameKey) : paper.name).title;
	}

	send(): void {
		if (this.busy) return;

		const missing = this.parts.find(({ isMissing }) => isMissing);

		if (missing) {
			this.acted.emit({ do: "open", part: missing.key });
			return;
		}

		this.isTried = true;
		if (this.hasSworn) this.acted.emit({ do: "send" });
		else this._focus("#company-swear");
	}

	/** A screen reader and the keyboard start each screen at its question. */
	private _focus(selector: string): void {
		setTimeout(() => this._host.querySelector<HTMLElement>(selector)?.focus());
	}
}
