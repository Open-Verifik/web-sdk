import { Routes } from "@angular/router";
import { MagicLinkVerifyComponent } from "./magic-link-verify.component";

export default [
	{
		path: "verify",
		component: MagicLinkVerifyComponent,
	},
	{
		path: "",
		redirectTo: "verify",
		pathMatch: "full",
	},
] as Routes;
