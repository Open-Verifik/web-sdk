import { isProtectedAntiBotUrl } from "./auth.interceptor";

describe("authInterceptor - isProtectedAntiBotUrl", () => {
    it("matches public SmartEnroll creation and HumanID endpoints without matching /me or /zk-proof", () => {
        expect(isProtectedAntiBotUrl("https://api.verifik.co/v2/app-registrations")).toBeTrue();
        expect(isProtectedAntiBotUrl("https://api.verifik.co/v2/app-registrations/")).toBeTrue();
        expect(isProtectedAntiBotUrl("https://api.verifik.co/v2/app-registrations?lang=en")).toBeTrue();
        expect(isProtectedAntiBotUrl("https://api.verifik.co/v2/app-registrations/human-id")).toBeTrue();
        expect(isProtectedAntiBotUrl("https://api.verifik.co/v2/app-logins/human-id")).toBeTrue();

        expect(isProtectedAntiBotUrl("https://api.verifik.co/v2/app-registrations/me")).toBeFalse();
        expect(isProtectedAntiBotUrl("https://api.verifik.co/v2/app-registrations/zk-proof")).toBeFalse();
        expect(isProtectedAntiBotUrl("https://api.verifik.co/v2/app-registrations/register-passkey")).toBeFalse();
    });
});
