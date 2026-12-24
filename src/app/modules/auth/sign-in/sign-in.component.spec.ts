import { Router } from "@angular/router";
import { FormBuilder } from "@angular/forms";
import { AntiBotChallengeService } from "app/core/services/anti-bot-challenge.service";
import { AuthSignInComponent } from "./sign-in.component";

describe("AuthSignInComponent - Biometric Sign-In AntiBot Wiring", () => {
    let component: AuthSignInComponent;
    let mockRouter: jasmine.SpyObj<Router>;
    let mockAntiBotService: jasmine.SpyObj<AntiBotChallengeService>;
    const fb = new FormBuilder();

    beforeEach(() => {
        mockRouter = jasmine.createSpyObj<Router>("Router", ["navigate"]);
        mockAntiBotService = jasmine.createSpyObj<AntiBotChallengeService>("AntiBotChallengeService", [
            "prepareVerificationHeaders",
        ]);

        component = Object.create(AuthSignInComponent.prototype);
        (component as any).platformId = "browser";
        (component as any)._router = mockRouter;
        (component as any)._antiBotChallengeService = mockAntiBotService;
        component.antiBotHeaders = null;
        component.project = { _id: "proj_test_123" } as any;
        component.projectFlow = { linkedProjectsMeta: [] } as any;
        component.typeLogin = "email";
        component.signInForm = fb.group({
            email: ["user@example.com"],
            phone: [""],
        });
        sessionStorage.removeItem("verifik_antibot_headers_proj_test_123");
    });

    afterEach(() => {
        sessionStorage.removeItem("verifik_antibot_headers_proj_test_123");
    });

    it("invokes AntiBotChallengeService.prepareVerificationHeaders and navigates to human-id on biometric action", async () => {
        const mockHeaders = {
            "X-Bot-Ticket": '{"ticketId":"t1"}',
            "X-Bot-Proof": '{"counter":1,"hash":"0000abc"}',
            "X-Bot-Attestation": '{"webdriver":false}',
        };
        mockAntiBotService.prepareVerificationHeaders.and.resolveTo(mockHeaders);

        component.onBiometricActionClick();
        await Promise.resolve();
        await Promise.resolve();

        expect(mockAntiBotService.prepareVerificationHeaders).toHaveBeenCalledWith("proj_test_123");
        expect(component.antiBotHeaders).toEqual(mockHeaders);
        expect(sessionStorage.getItem("verifik_antibot_headers_proj_test_123")).toBe(
            JSON.stringify(mockHeaders)
        );
        expect(mockRouter.navigate).toHaveBeenCalledWith(
            ["/sign-in", "proj_test_123", "human-id"],
            { queryParams: { identifier: "user@example.com", direct: "selfie" } }
        );
    });

    it("still navigates to human-id when AntiBotChallengeService.prepareVerificationHeaders rejects", async () => {
        mockAntiBotService.prepareVerificationHeaders.and.rejectWith(new Error("Challenge unavailable"));

        component.onBiometricActionClick();
        await Promise.resolve();
        await Promise.resolve();

        expect(mockAntiBotService.prepareVerificationHeaders).toHaveBeenCalledWith("proj_test_123");
        expect(component.antiBotHeaders).toBeNull();
        expect(mockRouter.navigate).toHaveBeenCalledWith(
            ["/sign-in", "proj_test_123", "human-id"],
            { queryParams: { identifier: "user@example.com", direct: "selfie" } }
        );
    });

    describe("HumanID sign-in switch", () => {
        const smartEnrollSource = (storageProvider: string) => ({
            _id: "enroll_1",
            name: "Enroll",
            status: "active",
            flowType: "onboarding",
            target: "personal",
            humanAuthn: { enabled: true, storageProvider },
        });

        it("shows the HumanID button when HumanID sign-in is on and face liveness is off", () => {
            component.projectFlow = { loginSettings: { humanId: true, faceLiveness: false }, linkedProjectsMeta: [] } as any;

            expect(component.showBiometricButton).toBeTrue();
            expect(component.biometricButtonLabel).toBe("login.continue_with_human_id");
            expect(component.biometricButtonIcon).toBe("qr_code_scanner");
        });

        it("hides the button when HumanID sign-in is switched off, even with face liveness on", () => {
            component.projectFlow = { loginSettings: { humanId: false, faceLiveness: true }, linkedProjectsMeta: [] } as any;

            expect(component.showBiometricButton).toBeFalse();
        });

        it("follows face liveness when the switch was never set", () => {
            component.projectFlow = { loginSettings: { faceLiveness: true }, linkedProjectsMeta: [] } as any;
            expect(component.showBiometricButton).toBeTrue();
            expect(component.biometricButtonLabel).toBe("login.continue_with_face");
            expect(component.biometricButtonIcon).toBe("face");

            component.projectFlow = { loginSettings: { faceLiveness: false }, linkedProjectsMeta: [] } as any;
            expect(component.showBiometricButton).toBeFalse();

            component.projectFlow = { linkedProjectsMeta: [] } as any;
            expect(component.showBiometricButton).toBeFalse();
        });

        it("keeps the HumanID label for a linked HumanAuthn project when the switch was never set", () => {
            component.projectFlow = {
                loginSettings: { faceLiveness: true },
                linkedProjectsMeta: [{ _id: "ha_1", status: "active", flowType: "humanAuthn", humanAuthn: { storageProvider: "ipfs" } }],
            } as any;

            expect(component.biometricButtonLabel).toBe("login.continue_with_human_id");
            expect(component.humanIdSourceProject?._id).toBe("ha_1");
        });

        it("reads the storage of a linked SmartEnroll source when HumanID sign-in is on", () => {
            component.projectFlow = {
                loginSettings: { humanId: true },
                linkedProjectsMeta: [smartEnrollSource("none")],
            } as any;

            component.onBiometricActionClick();

            expect(component.humanIdSourceProject?._id).toBe("enroll_1");
            expect(mockRouter.navigate).toHaveBeenCalledOnceWith(["/sign-in", "proj_test_123", "human-id"]);
        });

        it("does not treat a linked SmartEnroll project as the source while the switch is unset", () => {
            component.projectFlow = {
                loginSettings: { faceLiveness: true },
                linkedProjectsMeta: [smartEnrollSource("none")],
            } as any;

            component.onBiometricActionClick();

            expect(component.humanIdSourceProject).toBeUndefined();
            expect(mockRouter.navigate).toHaveBeenCalledOnceWith(
                ["/sign-in", "proj_test_123", "human-id"],
                { queryParams: { identifier: "user@example.com", direct: "selfie" } }
            );
        });
    });
});
