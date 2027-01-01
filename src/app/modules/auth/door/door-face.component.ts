import { CommonModule } from "@angular/common";
import { ChangeDetectorRef, Component, EventEmitter, Input, Output, ViewChild } from "@angular/core";

import { ImageScan } from "app/modules/auth/project";
import { DoorFaceStillComponent } from "./door-face-still.component";
import { DoorFaceTurnComponent } from "./door-face-turn.component";

/**
 * The face step in the window of the door: it finds the face, then asks for a turn to each side.
 * A person who can't turn their head, or a device that can't follow the turn, gets the plain selfie.
 */
@Component({
	selector: "door-face",
	standalone: true,
	imports: [CommonModule, DoorFaceStillComponent, DoorFaceTurnComponent],
	exportAs: "doorFace",
	template: `
		<door-face-turn
			*ngIf="asksTurn; else plain"
			[isHumanAuthn]="isHumanAuthn"
			(captured)="captured.emit($event)"
			(permissionDenied)="permissionDenied.emit()"
			(unavailable)="skipTurn()"
		></door-face-turn>
		<ng-template #plain>
			<door-face-still
				[isHumanAuthn]="isHumanAuthn"
				(captured)="captured.emit($event)"
				(permissionDenied)="permissionDenied.emit()"
			></door-face-still>
		</ng-template>
	`,
})
export class DoorFaceComponent {
	@Input() isHumanAuthn = false;

	@Output() captured = new EventEmitter<ImageScan>();
	@Output() permissionDenied = new EventEmitter<void>();

	@ViewChild(DoorFaceStillComponent) still?: DoorFaceStillComponent;
	@ViewChild(DoorFaceTurnComponent) turn?: DoorFaceTurnComponent;

	asksTurn = true;

	constructor(private _cdr: ChangeDetectorRef) {}

	get titleKey(): string {
		return (this.asksTurn && this.turn?.titleKey) || "door.face_title";
	}

	get tipKey(): string {
		return (this.asksTurn ? this.turn : this.still)?.tipKey || "door.face_wait";
	}

	/** The person is being asked to turn, so the page offers a way around it. */
	get canSkipTurn(): boolean {
		return this.asksTurn && Boolean(this.turn?.isTurning || this.turn?.isStuck);
	}

	get isStuck(): boolean {
		return this.asksTurn && Boolean(this.turn?.isStuck);
	}

	retry(): void {
		void this.turn?.start();
	}

	skipTurn(): void {
		this.asksTurn = false;
		this._cdr.markForCheck();
	}
}
