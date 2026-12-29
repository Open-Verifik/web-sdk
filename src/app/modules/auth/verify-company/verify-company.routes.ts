import { inject } from "@angular/core";
import { Router, Routes } from "@angular/router";

import { VerifyCompanyComponent } from "./verify-company.component";

const LIVE_HOSTS = new Set(["access.verifik.co", "auth.verifik.co"]);

/** The tour shows an invented company, so it never opens on the live site. */
export const isNotLive = (hostname = window.location.hostname) => !LIVE_HOSTS.has(hostname) || inject(Router).parseUrl("/");

export default [
	{
		path: "tour",
		canActivate: [() => isNotLive()],
		loadComponent: () => import("./tour/company-tour.component").then((module) => module.CompanyTourComponent),
	},
	{
		path: "person/:projectId",
		loadComponent: () => import("./verify-person.component").then((module) => module.VerifyPersonComponent),
	},
	{
		path: "link/:projectId",
		loadComponent: () => import("./dead-link.component").then((module) => module.DeadLinkComponent),
	},
	{
		path: ":projectId",
		component: VerifyCompanyComponent,
	},
] as Routes;
