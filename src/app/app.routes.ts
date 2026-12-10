import { Route } from "@angular/router";
import { AuthGuard } from "app/core/auth/guards/auth.guard";
import { NoAuthGuard } from "app/core/auth/guards/noAuth.guard";
import { LayoutComponent } from "app/layout/layout.component";
import { environment } from "environments/environment";

// sandbox-auth and sandbox-access use sandboxProject
// production uses verifikProject
// localhost uses sandboxProject
const defaultPath =
    window.location.hostname.includes("localhost") ||
    window.location.hostname.includes("sandbox-auth.verifik.co") ||
    window.location.hostname.includes("sandbox-access.verifik.co")
        ? `/sign-in/${environment.sandboxProject}`
        : `/sign-in/${environment.verifikProject}`;

export const appRoutes: Route[] = [
    { path: "", pathMatch: "full", redirectTo: defaultPath },
    { path: "signed-in-redirect", pathMatch: "full", redirectTo: defaultPath },
    {
        path: "",
        canActivate: [NoAuthGuard],
        canActivateChild: [NoAuthGuard],
        component: LayoutComponent,
        data: {
            layout: "empty",
        },
        children: [
            {
                path: "confirmation-required",
                loadChildren: () => import("app/modules/auth/confirmation-required/confirmation-required.routes"),
            },
            {
                path: "reset-password",
                loadChildren: () => import("app/modules/auth/reset-password/reset-password.routes"),
            },
            {
                path: "sign-in",
                loadChildren: () => import("app/modules/auth/sign-in/sign-in.routes"),
            },
            {
                path: "magic-link",
                loadChildren: () => import("app/modules/auth/magic-link/magic-link.routes"),
            },
            {
                path: "step-up",
                loadChildren: () => import("app/modules/auth/step-up/step-up.routes"),
            },
            {
                path: "account/security",
                loadChildren: () => import("app/modules/account/security/security.routes"),
            },
            {
                path: "sign-up",
                loadChildren: () => import("app/modules/auth/sign-up/sign-up.routes"),
            },
            {
                path: "s",
                loadChildren: () => import("app/modules/session-entry/session-entry.routes"),
            },
            {
                path: "k",
                loadChildren: () => import("app/modules/auth/verify-business/kyb-short-entry.routes"),
            },
            {
                path: "verify",
                loadChildren: () => import("app/modules/auth/verify/verify.routes"),
            },
            {
                path: "verify-business",
                loadChildren: () => import("app/modules/auth/verify-business/verify-business.routes"),
            },
            {
                path: "business",
                redirectTo: "verify-business",
            },
        ],
    },
    {
        path: "",
        canActivate: [AuthGuard],
        canActivateChild: [AuthGuard],
        component: LayoutComponent,
        data: {
            layout: "empty",
        },
        children: [
            {
                path: "sign-out",
                loadChildren: () => import("app/modules/auth/sign-out/sign-out.routes"),
            },
            {
                path: "unlock-session",
                loadChildren: () => import("app/modules/auth/unlock-session/unlock-session.routes"),
            },
        ],
    },
    {
        path: "dev-test",
        component: LayoutComponent,
        data: {
            layout: "empty",
        },
        children: [
            {
                path: "",
                loadChildren: () => import("app/modules/dev-test/dev-test.routes"),
            },
        ],
    },
    {
        path: "l",
        component: LayoutComponent,
        data: {
            layout: "empty",
        },
        children: [
            {
                path: "",
                loadChildren: () => import("app/modules/auth/smart-link/smart-link.routes"),
            },
        ],
    },
    {
        path: "link",
        component: LayoutComponent,
        data: {
            layout: "empty",
        },
        children: [
            {
                path: "",
                loadChildren: () => import("app/modules/auth/smart-link/smart-link.routes"),
            },
        ],
    },
];
