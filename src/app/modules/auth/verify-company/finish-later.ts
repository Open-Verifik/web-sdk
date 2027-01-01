import { Injectable } from "@angular/core";
import { Subject } from "rxjs";

/** Lets the person leave the file from any step. The page around each step shows it; the company's flow answers it. */
@Injectable()
export class FinishLater {
	readonly asked = new Subject<void>();
	/** There is an address to send the link to, and something to come back for. */
	isOffered = false;
}
