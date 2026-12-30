import { inject } from "@angular/core";
import { Router, Routes } from "@angular/router";

import { isLiveSite } from "../tour/tour";
import { VerifyV4Component } from "./verify-v4.component";

/** The design tour shows invented people, so it never opens on the live site. */
const isNotLive = () => !isLiveSite() || inject(Router).parseUrl("/");

export default [
	{
		path: "tour",
		canActivate: [isNotLive],
		loadComponent: () => import("./tour/v4-tour.component").then((module) => module.V4TourComponent),
	},
	{
		path: ":projectId",
		component: VerifyV4Component,
	},
] as Routes;
