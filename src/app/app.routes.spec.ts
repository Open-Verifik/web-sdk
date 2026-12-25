import { buildAppRoutes, resolveDefaultPath } from "./app.routes";

describe("appRoutes", () => {
    it("excludes dev-test routes in production builds", () => {
        const routes = buildAppRoutes(true, "/sign-in/prod-project", { path: "dev-test" });
        expect(routes.some((route) => route.path === "dev-test")).toBeFalse();
    });

    it("includes dev-test routes in non-production builds", () => {
        const routes = buildAppRoutes(false, "/sign-in/sandbox-project", { path: "dev-test" });
        expect(routes.some((route) => route.path === "dev-test")).toBeTrue();
    });

    it("uses sandboxProject on localhost, staging, testing, and sandbox hosts", () => {
        expect(resolveDefaultPath("localhost", "sandbox-1", "prod-1")).toBe("/sign-in/sandbox-1");
        expect(resolveDefaultPath("staging-access.verifik.co", "sandbox-1", "prod-1")).toBe("/sign-in/sandbox-1");
        expect(resolveDefaultPath("testing-access.verifik.co", "sandbox-1", "prod-1")).toBe("/sign-in/sandbox-1");
        expect(resolveDefaultPath("sandbox-auth.verifik.co", "sandbox-1", "prod-1")).toBe("/sign-in/sandbox-1");
        expect(resolveDefaultPath("sandbox-access.verifik.co", "sandbox-1", "prod-1")).toBe("/sign-in/sandbox-1");
        expect(resolveDefaultPath("access.verifik.co", "sandbox-1", "prod-1")).toBe("/sign-in/prod-1");
    });
});
