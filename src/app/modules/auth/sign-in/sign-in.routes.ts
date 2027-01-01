import { inject } from "@angular/core";
import { Router, Routes } from "@angular/router";

import { AuthSignInComponent } from "app/modules/auth/sign-in/sign-in.component";
import { isLiveSite } from "app/modules/auth/tour/tour";

import { environment } from "environments/environment";

const defaultPath =
    window.location.hostname.includes("localhost") ||
    window.location.hostname.includes("staging-access.verifik.co") ||
    window.location.hostname.includes("sandbox-auth.verifik.co") ||
    window.location.hostname.includes("sandbox-access.verifik.co")
        ? `/sign-in/${environment.sandboxProject}`
        : `/sign-in/${environment.verifikProject}`;

/** The tour shows an invented person, so it never opens on the live site. */
const isNotLive = () => !isLiveSite() || inject(Router).parseUrl("/");

export default [
    { path: "", pathMatch: "full", redirectTo: defaultPath },
    {
        path: "tour",
        canActivate: [isNotLive],
        loadComponent: () => import("../door/tour/door-tour.component").then((m) => m.DoorTourComponent),
    },
    { path: ":id/biometrics", redirectTo: ":id/human-id", pathMatch: "full" },
    {
        path: ":id/human-id",
        loadComponent: () =>
            import("../human-id-login/human-id-login.component").then(
                (m) => m.HumanIdLoginComponent
            ),
    },
    {
        path: ":id",
        component: AuthSignInComponent,
    },
] as Routes;
