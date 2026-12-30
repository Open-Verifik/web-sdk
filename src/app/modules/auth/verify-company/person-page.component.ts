import { CommonModule } from "@angular/common";
import { Component, ElementRef, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TranslocoModule, TranslocoService } from "@ngneat/transloco";

import { ICONS, SEAL_ICONS } from "./company-art";
import { localeOf } from "./company-words";
import { OwnerRingComponent } from "./owner-ring.component";
import { readShare, shareOf } from "./owners-flow";
import { Denial, PersonAction, PersonScreen } from "./person-flow";

/** The pages around a person's ID and face. It draws and asks; the parent decides. */
@Component({
	selector: "person-page",
	standalone: true,
	imports: [CommonModule, FormsModule, OwnerRingComponent, TranslocoModule],
	styleUrls: ["./company-body.scss", "./person-page.component.scss"],
	templateUrl: "./person-page.component.html",
})
export class PersonPageComponent implements OnChanges {
	/** The first name of whoever is filling the company in. */
	@Input() by = "";
	@Input() busy = false;
	/** This page came from the company's file, and goes back to it. */
	@Input() canReturn = false;
	/** It's the company's own page, so another file can start from it. */
	@Input() canStartOver = false;
	@Input() channel: "email" | "phone" = "email";
	@Input() company = "";
	@Input() confirmedShare: number | null = null;
	/** A translated key. */
	@Input() error = "";
	@Input() expiredAt = "";
	@Input() hasFace = true;
	@Input() hasId = true;
	/** Whoever fills the company in, not somebody who got a link. */
	@Input() isMe = false;
	/** This phone took over from a computer. */
	@Input() isPhoneOfComputer = false;
	@Input() name = "";
	@Input() privacyUrl = "";
	@Input() project = "";
	@Input() screen: PersonScreen = "start";
	@Input() sentTo = "";
	@Input() share = 0;
	@Output() acted = new EventEmitter<PersonAction>();

	isTried = false;
	written = "";

	readonly denials: { answer: Denial; icon: string; key: string }[] = [
		{ answer: "wrong_person", icon: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4.5 20c.5-4 3.5-6 7.5-6s7 2 7.5 6", key: "wrong" },
		{ answer: "not_owner", icon: "M10 5H5v14h5M14 8l4 4-4 4M18 12H9", key: "left" },
		{ answer: "fraud", icon: "M12 3.5 5 6v5.5c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6ZM12 8.5v4M12 15.5v.01", key: "fraud" },
	];
	readonly face = SEAL_ICONS.you;
	readonly icons = ICONS;

	private readonly _host: HTMLElement = inject(ElementRef).nativeElement;
	private readonly _transloco = inject(TranslocoService);

	get firstName(): string {
		return this.name.trim().split(/\s+/)[0] || "";
	}

	get initials(): string {
		const words = this.name.trim().split(/\s+/).filter(Boolean);

		return [words[0], words.length > 1 ? words[words.length > 2 ? words.length - 2 : 1] : ""]
			.map((word) => [...(word || "")][0] || "")
			.join("")
			.toUpperCase();
	}

	get isShareWrong(): boolean {
		const share = shareOf(this.written);

		return this.isTried && (share === null || share === this.share);
	}

	get until(): string {
		if (!this.expiredAt) return "";

		return new Intl.DateTimeFormat(localeOf(this._transloco.getActiveLang()), { dateStyle: "full" }).format(new Date(this.expiredAt));
	}

	ngOnChanges(changes: SimpleChanges): void {
		if (!changes.screen) return;

		this.isTried = false;
		if (!changes.screen.firstChange) this._focus("h1");
	}

	writeShare(event: Event): void {
		this.written = readShare(event.target as HTMLInputElement);
	}

	sendShare(): void {
		if (this.busy) return;

		this.isTried = true;
		if (this.isShareWrong) this._focus('[aria-invalid="true"]');
		else this.acted.emit({ do: "share", share: shareOf(this.written) as number });
	}

	/** A screen reader and the keyboard start each screen at its question. */
	private _focus(selector: string): void {
		setTimeout(() => this._host.querySelector<HTMLElement>(selector)?.focus());
	}
}
