import { Route } from "@angular/router";
import { AuthGuard } from "app/core/auth/guards/auth.guard";
import { NoAuthGuard } from "app/core/auth/guards/noAuth.guard";
import { LayoutComponent } from "app/layout/layout.component";
import { environment } from "environments/environment";

export function resolveDefaultPath(hostname: string, sandboxProject: string, verifikProject: string): string {
    const useSandbox =
        hostname.includes("localhost") ||
        hostname.includes("staging-access.verifik.co") ||
        hostname.includes("testing-access.verifik.co") ||
        hostname.includes("sandbox-auth.verifik.co") ||
        hostname.includes("sandbox-access.verifik.co");
    return useSandbox ? `/sign-in/${sandboxProject}` : `/sign-in/${verifikProject}`;
}

export function buildAppRoutes(isProduction: boolean, defaultPath: string, devTestRoute?: Route): Route[] {
    return [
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
                    path: "v4",
                    loadChildren: () => import("app/modules/auth/verify-v4/verify-v4.routes"),
                },
                {
                    path: "verify-business",
                    loadChildren: () => import("app/modules/auth/verify-business/verify-business.routes"),
                },
                {
                    path: "company",
                    loadChildren: () => import("app/modules/auth/verify-company/verify-company.routes"),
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
        ...(!isProduction && devTestRoute ? [devTestRoute] : []),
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
}

const currentHostname = typeof window !== "undefined" ? window.location.hostname : "";
const defaultPath = resolveDefaultPath(currentHostname, environment.sandboxProject, environment.verifikProject);

// Gate dev-test route on environment.production directly so production builds tree-shake the lazy chunk too
const devTestRoute: Route | undefined = !environment.production
    ? {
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
      }
    : undefined;

export const appRoutes: Route[] = buildAppRoutes(environment.production, defaultPath, devTestRoute);
