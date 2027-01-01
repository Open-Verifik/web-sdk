import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from "@angular/core";

/** Six boxes over one real input, so pasting, autofill and screen readers work as in any field. */
@Component({
	selector: "door-code",
	standalone: true,
	imports: [CommonModule],
	changeDetection: ChangeDetectionStrategy.OnPush,
	styleUrls: ["./door-code.component.scss"],
	template: `
		<label class="code">
			<span class="code__label">{{ label }}</span>
			<input
				#field
				autocomplete="one-time-code"
				data-first
				inputmode="numeric"
				maxlength="6"
				[attr.aria-describedby]="describedBy || null"
				[attr.aria-invalid]="isWrong"
				[readOnly]="isBusy"
				[value]="value"
				(input)="type(field)"
			/>
			<span *ngFor="let box of boxes" aria-hidden="true" class="code__box" [class.is-next]="box === value.length">{{ value[box] }}</span>
		</label>
	`,
})
export class DoorCodeComponent {
	@Input() describedBy = "";
	@Input() isBusy = false;
	@Input() isWrong = false;
	@Input() label = "";
	@Input() value = "";

	@Output() valueChange = new EventEmitter<string>();

	readonly boxes = [0, 1, 2, 3, 4, 5];

	type(field: HTMLInputElement): void {
		const code = field.value.replace(/\D/g, "").slice(0, 6);

		field.value = code;

		if (code !== this.value) this.valueChange.emit(code);
	}
}
