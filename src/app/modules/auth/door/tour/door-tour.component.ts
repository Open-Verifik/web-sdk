import { CommonModule } from "@angular/common";
import { AfterViewChecked, Component, ElementRef, HostListener, inject, OnDestroy, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { TranslocoService } from "@ngneat/transloco";

import type { AuthSignInComponent } from "../../sign-in/sign-in.component";
import { placeOf, postTour, sampleQr, TOUR_COLORS, TourMessage } from "../../tour/tour";
import { TourFrameComponent } from "../../tour/tour-frame.component";
import { DoorBrand, doorBrand } from "../door-palette";
import { TourBothComponent, TourFaceComponent, TourLinkComponent, TourMfaComponent, TourSignInComponent } from "./door-tour-pages";
import { DOOR_CHAPTERS, DOOR_STOPS, DoorStop, FACE_ART, TOUR_APP, tourSignIn } from "./door-tour.data";

interface Scene {
	set: object;
	signIn: AuthSignInComponent;
	stop: DoorStop;
}

const USES = ["change", "click", "input", "submit"];

/** The pages send a photo as JPEG, so the drawn face has to be one too. */
const asJpeg = async (address: string): Promise<string> => {
	const image = new Image();

	image.src = address;
	await image.decode();

	const canvas = Object.assign(document.createElement("canvas"), { height: 480, width: 480 });

	canvas.getContext("2d")?.drawImage(image, 0, 0, 480, 480);

	return canvas.toDataURL("image/jpeg", 0.9).split(",")[1];
};

/** A walk through every way to sign in with SmartAccess, with an invented app and person: `/sign-in/tour`. */
@Component({
	selector: "door-tour",
	standalone: true,
	imports: [CommonModule, TourBothComponent, TourFaceComponent, TourFrameComponent, TourLinkComponent, TourMfaComponent, TourSignInComponent],
	host: { class: "door-host" },
	styles: [":host { display: block; }"],
	template: `
		<ng-container *ngIf="isPage; else outside">
			<!-- One scene at a time, always drawn from the start. -->
			<ng-container *ngFor="let scene of scenes" [ngSwitch]="scene.stop.page">
				<tour-sign-in *ngSwitchCase="'signIn'" [set]="scene.set" [signIn]="scene.signIn"></tour-sign-in>
				<tour-both *ngSwitchCase="'both'" [set]="scene.set" [signIn]="scene.signIn"></tour-both>
				<tour-mfa *ngSwitchCase="'mfa'" token="" mode="challenge" [set]="scene.set"></tour-mfa>
				<tour-link *ngSwitchCase="'link'" [set]="scene.set"></tour-link>
				<tour-face *ngSwitchCase="'face'" [pose]="scene.stop.pose || 'center'" [qr]="qr" [set]="scene.set"></tour-face>
			</ng-container>
		</ng-container>
		<ng-template #outside><tour-frame path="/sign-in/tour" title="SmartAccess" [chapters]="chapters" [stops]="stops"></tour-frame></ng-template>
	`,
})
export class DoorTourComponent implements AfterViewChecked, OnDestroy, OnInit {
	isPage = false;
	qr = "";
	scenes: Scene[] = [];

	readonly chapters = DOOR_CHAPTERS;
	readonly stops = DOOR_STOPS;

	private _backdrop = "solid";
	private _color = TOUR_COLORS[0].color;
	private _drawing = "";
	private _photo = "";
	private _stop = DOOR_STOPS[0];

	private readonly _computer = window.matchMedia("(min-width: 900px)");
	private readonly _host: HTMLElement = inject(ElementRef).nativeElement;
	private readonly _route = inject(ActivatedRoute);
	private readonly _transloco = inject(TranslocoService);

	async ngOnInit(): Promise<void> {
		this.isPage = this._route.snapshot.queryParamMap.get("page") === "1";
		if (!this.isPage) return;

		// Caught on the way down, before the page's own handlers.
		USES.forEach((use) => this._host.addEventListener(use, this._onUse, true));
		this._computer.addEventListener("change", this._draw);

		[this.qr, this._photo] = await Promise.all([sampleQr(), asJpeg(FACE_ART)]);
		postTour(window.parent, { type: "tour-ready" });
	}

	ngOnDestroy(): void {
		USES.forEach((use) => this._host.removeEventListener(use, this._onUse, true));
		this._computer.removeEventListener("change", this._draw);
	}

	/** Only once the stop is really drawn. */
	ngAfterViewChecked(): void {
		if (!this._drawing) return;

		postTour(window.parent, { at: this._drawing, type: "tour-shown" });
		this._drawing = "";
	}

	@HostListener("window:verifik-tour", ["$event.detail"])
	onMessage(data: TourMessage): void {
		if (!this.isPage || data.type !== "tour-show") return;

		this._backdrop = data.backdrop;
		this._color = data.color;
		this._stop = DOOR_STOPS.find(({ id }) => id === data.at) || DOOR_STOPS[0];
		this._draw();
		this._drawing = data.at;
	}

	private readonly _draw = (): void => {
		const stop = this._stop;
		const brand: DoorBrand = doorBrand({ branding: { backgroundStyle: this._backdrop, buttonColor: this._color }, name: TOUR_APP });

		this.scenes = [{ set: { brand, faceBase64: this._photo, qrDataUrl: this.qr, ...stop.set }, signIn: tourSignIn(stop), stop }];
	};

	/** Only the language and the fields work as they do for real. Every button leads to another stop. */
	private readonly _onUse = (event: Event): void => {
		const target = event.target as HTMLInputElement;
		const button = target.closest("a, button");

		if (event.type === "input") {
			// A whole code goes by itself, as on the real page.
			if (target.closest("door-code") && target.value.replace(/\D/g, "").length >= 6) {
				event.stopPropagation();
				this._move(this._stop.next || 1);
			}
			return;
		}
		if (event.type === "change" && target.type !== "file") return;
		if (event.type === "click" && !button) return;

		const place = button && placeOf(button, this._stop, (key) => this._transloco.translate(key, { app: TOUR_APP }));

		if (event.type === "click" && place === "") return;

		event.preventDefault();
		event.stopPropagation();

		if (event.type !== "click" || !button) return;

		if (place) this._move(place);
		else if (button.matches(".dp-main, .dp-tiles button")) this._move(this._stop.next || 1);
	};

	private _move(to: number | string): void {
		postTour(window.parent, { to, type: "tour-moved" });
	}
}
