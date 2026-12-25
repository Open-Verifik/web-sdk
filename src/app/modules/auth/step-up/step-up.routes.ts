import { Routes } from "@angular/router";
import { StepUpChallengeComponent } from "./step-up-challenge.component";

export default [
	{
		path: ":challengeId",
		component: StepUpChallengeComponent,
	},
] as Routes;
