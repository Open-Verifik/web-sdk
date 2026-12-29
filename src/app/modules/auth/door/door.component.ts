import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, Input } from "@angular/core";
import { TranslocoModule } from "@ngneat/transloco";

import { DOOR_ICONS, DoorIcon } from "./door-icons";

const SEAL =
	"M43.8 24Q45.6 28.3 42.3 31.6Q42.3 36.2 38 38Q36.2 42.3 31.6 42.3Q28.3 45.6 24 43.8Q19.7 45.6 16.4 42.3Q11.8 42.3 10 38Q5.7 36.2 5.7 31.6Q2.4 28.3 4.2 24Q2.4 19.7 5.7 16.4Q5.7 11.8 10 10Q11.8 5.7 16.4 5.7Q19.7 2.4 24 4.2Q28.3 2.4 31.6 5.7Q36.2 5.7 38 10Q42.3 11.8 42.3 16.4Q45.6 19.7 43.8 24Z";

/** What the round window shows. `custom` is whatever is placed inside the element, such as the camera. */
export type DoorWindow = DoorIcon | "custom" | "glass";

/** The door of the app the person is entering. Its sign says which app it is, and it opens once they are in. */
@Component({
	selector: "app-door",
	standalone: true,
	imports: [CommonModule, TranslocoModule],
	changeDetection: ChangeDetectionStrategy.OnPush,
	styleUrls: ["./door.component.scss"],
	template: `
		<ng-container *transloco="let t">
			<span class="door__alt">{{ t(isOpen ? "door.alt_open" : app ? "door.alt_closed" : "door.alt_blank", { app }) }}</span>
			<span *ngIf="checksDone !== null && !isOpen" class="door__alt">{{ t("door.both_done", { done: checksDone }) }}</span>
			<div class="door__frame"></div>

			<ng-container *ngIf="isOpen">
				<div class="door__room" aria-hidden="true">
					<b>{{ app }}</b>
					<i style="width: 62%"></i>
					<i style="width: 84%"></i>
					<span></span>
					<i style="width: 74%"></i>
					<i style="width: 48%"></i>
				</div>
				<div class="door__ajar" aria-hidden="true"><i></i></div>
				<svg class="door__seal" viewBox="0 0 48 48" aria-hidden="true">
					<path fill="#297a3a" [attr.d]="seal" />
					<path d="M15.5 24.5l5.7 5.6L33 18.2" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.4" />
				</svg>
			</ng-container>

			<div *ngIf="!isOpen" class="door__leaf">
				<div class="door__window">
					<div *ngIf="window === 'glass'" class="door__glass"></div>
					<div *ngIf="icon" class="door__glass door__glass--icon">
						<svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="icon" /></svg>
					</div>
					<ng-content></ng-content>
				</div>
				<div class="door__sign" aria-hidden="true">
					<b *ngIf="app; else blank" [class.is-long]="app.length > 16" [class.is-longer]="app.length > 32">{{ app }}</b>
					<img *ngIf="logo" [src]="logo" alt="" />
					<ng-template #blank><i></i><i></i></ng-template>
				</div>
				<div *ngIf="checksDone !== null" class="door__checks" aria-hidden="true">
					<span *ngFor="let check of [1, 2]">
						<svg *ngIf="checksDone >= check" viewBox="0 0 48 48">
							<path fill="#297a3a" [attr.d]="seal" />
							<path d="M15.5 24.5l5.7 5.6L33 18.2" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.4" />
						</svg>
					</span>
				</div>
				<div class="door__handle"><i></i></div>
			</div>
		</ng-container>
	`,
})
export class DoorComponent {
	@Input() app = "";
	/** Checks passed out of two. Empty when the sign-in has only one. */
	@Input() checksDone: number | null = null;
	@Input() isOpen = false;
	@Input() logo = "";
	@Input() window: DoorWindow = "glass";

	readonly seal = SEAL;

	get icon(): string {
		return DOOR_ICONS[this.window as DoorIcon] || "";
	}
}
