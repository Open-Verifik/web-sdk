import { CommonModule } from "@angular/common";
import { Component, ElementRef, EventEmitter, inject, Input, OnChanges, OnDestroy, Output, SimpleChanges, ViewChild } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TranslocoModule, TranslocoService } from "@ngneat/transloco";

import { ICONS } from "./company-art";
import { CompanyDraft, emptyCompany, FileSheet, RegistryAnswer, companySeal, SealKey, SealState } from "./company-flow";
import { CompanyShellComponent } from "./company-shell.component";
import { longDate, nameOfCountry } from "./company-words";
import { PAPER_MARKS, PaperArtComponent } from "./paper-art.component";
import { pageFrom, PaperPage, pdfFrom, problemOf, sortFiles } from "./paper-file";
import {
	MAX_PAPER_MB,
	MISSING_REASONS,
	hasQuestion,
	nextPaper,
	isPendingPaper,
	Paper,
	PaperAction,
	PaperConcern,
	PaperDifference,
	PaperFact,
	PaperProblem,
	PaperScreen,
	papersSeal,
	splitName,
} from "./papers-flow";

/** The papers step: which paper, a drawn example of it, and what we read in it. It draws and asks; the parent decides. */
@Component({
	selector: "papers-page",
	standalone: true,
	imports: [CommonModule, CompanyShellComponent, FormsModule, PaperArtComponent, TranslocoModule],
	styleUrls: ["./company-body.scss", "./papers-page.component.scss"],
	templateUrl: "./papers-page.component.html",
})
export class PapersPageComponent implements OnChanges, OnDestroy {
	@ViewChild("picker") picker?: ElementRef<HTMLInputElement>;

	@Input() busy = false;
	/** The client lets the company go on without a paper, if it says why. */
	@Input() canExplain = false;
	@Input() backgroundStyle: string | null = null;
	@Input() color: string | null = null;
	/** The paper on the screen. */
	@Input() paper: Paper | null = null;
	/** What a person will have to look at in the paper that was just sent. */
	@Input() concern: PaperConcern | null = null;
	@Input() differences: PaperDifference[] = [];
	@Input() draft: CompanyDraft = emptyCompany();
	@Input() error = "";
	@Input() facts: PaperFact[] = [];
	/** The photos taken so far. The tour starts with some. */
	@Input() pages: Pick<PaperPage, "bytes" | "height" | "url" | "width">[] = [];
	@Input() papers: Paper[] = [];
	@Input() problem: PaperProblem | null = null;
	/** The list leads back to the last look, not to the owners. */
	@Input() isReviewing = false;
	@Input() picture = "";
	@Input() project = "";
	@Input() registry: RegistryAnswer = null;
	@Input() screen: PaperScreen = "papers";
	@Input() textColor: string | null = null;
	@Output() acted = new EventEmitter<PaperAction>();

	isOpening = false;
	isOver = false;

	readonly asks = hasQuestion;
	readonly icons = ICONS;
	/** A paper that can stay as it is, for a person to look at. */
	readonly canKeep = (problem: PaperProblem | null): boolean => problem === "unread" || problem === "oldPaper" || problem === "otherPaper";
	readonly isPending = isPendingPaper;
	readonly marks = PAPER_MARKS;
	readonly maxMb = MAX_PAPER_MB;
	readonly reasons = MISSING_REASONS;
	/** A computer's camera is a poor scanner. */
	readonly takesPhotos = window.matchMedia("(pointer: coarse)").matches;

	private readonly _host: HTMLElement = inject(ElementRef).nativeElement;
	private readonly _transloco = inject(TranslocoService);

	get country(): string {
		return nameOfCountry(this.draft.country, this._transloco.getActiveLang());
	}

	get groups(): { isNeeded: boolean; papers: Paper[] }[] {
		return [true, false]
			.map((isNeeded) => ({
				isNeeded,
				papers: this.papers.filter((paper) => paper.isNeeded === isNeeded),
			}))
			.filter((group) => group.papers.length);
	}

	/** A paper was left with a question open. */
	get isAsking(): boolean {
		return this.papers.some(hasQuestion);
	}

	get isDone(): boolean {
		return !nextPaper(this.papers);
	}

	get isStarted(): boolean {
		return this.papers.some((paper) => paper.state !== "missing");
	}

	get seals(): Partial<Record<SealKey, SealState>> {
		return {
			company: companySeal(this.registry),
			papers: papersSeal(this.papers),
		};
	}

	get sheets(): FileSheet[] {
		const sheets: FileSheet[] = this.registry === "found" ? ["record"] : [];

		return this.papers.some((paper) => paper.state === "sent" || paper.state === "approved") ? [...sheets, "papers"] : sheets;
	}

	shown(value: string): string {
		return longDate(value, this._transloco.getActiveLang());
	}

	ngOnChanges(changes: SimpleChanges): void {
		if (changes.paper && changes.paper.previousValue?.code !== this.paper?.code && !changes.pages) this._drop();
		if (!changes.screen) return;

		// Once the paper is in, its photos are no longer needed.
		if (["papers", "says", "differs"].includes(this.screen) && !changes.pages) this._drop();
		if (!changes.screen.firstChange) this._focus("h1");
	}

	ngOnDestroy(): void {
		this._drop();
	}

	split(paper: Paper): { detail: string; title: string } {
		return splitName(paper.nameKey ? this._transloco.translate(paper.nameKey) : paper.name);
	}

	choose(takesPhoto = false): void {
		const picker = this.picker?.nativeElement;

		if (!picker || this.isOpening) return;

		picker.value = "";
		picker.multiple = !takesPhoto;
		picker.accept = takesPhoto ? "image/*" : "application/pdf,image/jpeg,image/png,image/webp";
		if (takesPhoto) picker.setAttribute("capture", "environment");
		else picker.removeAttribute("capture");
		picker.click();
	}

	async take(list: FileList | File[] | null | undefined): Promise<void> {
		const files = Array.from(list || []);

		if (!files.length || this.isOpening) return;

		const { pdf, photos, problem } = sortFiles(files);

		if (problem) return this.acted.emit({ do: "problem", problem });
		if (pdf) return this._send(pdf);

		// Photos add up only while the person is looking at them.
		if (this.screen !== "pages") this._drop();
		this.isOpening = true;

		try {
			for (const photo of photos) this.pages = [...this.pages, await pageFrom(photo)];
			this.acted.emit({ do: "pages" });
		} catch {
			this.acted.emit({ do: "problem", problem: "broken" });
		} finally {
			this.isOpening = false;
		}
	}

	remove(index: number): void {
		URL.revokeObjectURL(this.pages[index].url);
		this.pages = this.pages.filter((_page, at) => at !== index);

		if (this.pages.length) this._focus("h1");
		else this.acted.emit({ do: "other" });
	}

	sendPages(): Promise<void> {
		return this._send(pdfFrom(this.pages, `${this.paper?.code || "paper"}.pdf`));
	}

	submit(): void {
		if (this.busy || this.isOpening) return;

		if (this.screen === "add") this.choose();
		else if (this.screen === "pages") void this.sendPages();
		else this.acted.emit({ do: "next" });
	}

	private async _send(file: File): Promise<void> {
		const problem = await problemOf(file);

		this.acted.emit(problem ? { do: "problem", problem } : { do: "send", file });
	}

	private _drop(): void {
		for (const page of this.pages) URL.revokeObjectURL(page.url);
		this.pages = [];
	}

	/** A screen reader and the keyboard start each screen at its question. */
	private _focus(selector: string): void {
		setTimeout(() => this._host.querySelector<HTMLElement>(selector)?.focus());
	}
}
