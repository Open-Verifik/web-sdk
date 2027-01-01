import {
	AuthService,
	allowBridgeUrl,
	bridgeOfDashboardTheyLeft,
	bridgeUrlUsesLocalDevAppHost,
	isAllowedExternalRedirectUrl,
	isExactAccessAppHost,
	resolveEmptySmartAgentBridge,
	selectsLocalDevSandboxProject,
} from "./auth.service";

describe("auth local-dev .app hosts", () => {
	const PROD_BRIDGE = "https://ai.verifik.co/bridge";
	const LOCAL_BRIDGE = "https://verifik.app/bridge";

	describe("selectsLocalDevSandboxProject", () => {
		it("selects sandbox for localhost and exact access.app only in the dev build", () => {
			expect(selectsLocalDevSandboxProject("localhost", false)).toBeTrue();
			expect(selectsLocalDevSandboxProject("LOCALHOST", false)).toBeTrue();
			expect(selectsLocalDevSandboxProject("app.localhost", false)).toBeTrue();
			expect(selectsLocalDevSandboxProject("access.app", false)).toBeTrue();
			expect(selectsLocalDevSandboxProject("Access.APP", false)).toBeTrue();
		});

		it("never selects sandbox for access.app in production or staging builds", () => {
			expect(selectsLocalDevSandboxProject("access.app", true)).toBeFalse();
			expect(selectsLocalDevSandboxProject("kyc.access.app", true)).toBeFalse();
		});

		it("rejects substring and look-alike hosts", () => {
			for (const production of [false, true]) {
				expect(selectsLocalDevSandboxProject("access.app.evil.com", production)).toBeFalse();
				expect(selectsLocalDevSandboxProject("evilaccess.app", production)).toBeFalse();
				expect(selectsLocalDevSandboxProject("localhost.evil.com", production)).toBeFalse();
				expect(selectsLocalDevSandboxProject("notlocalhost", production)).toBeFalse();
				expect(selectsLocalDevSandboxProject("kyc.access.app", production)).toBeFalse();
				expect(selectsLocalDevSandboxProject("access.verifik.co", production)).toBeFalse();
			}
		});
	});

	describe("resolveEmptySmartAgentBridge", () => {
		it("sends the production access host to ai.verifik.co when the env bridge is empty", () => {
			expect(resolveEmptySmartAgentBridge("access.verifik.co", true)).toBe(PROD_BRIDGE);
			expect(resolveEmptySmartAgentBridge("ACCESS.VERIFIK.CO", false)).toBe(PROD_BRIDGE);
		});

		it("allows verifik.app only for exact local-dev hosts", () => {
			expect(resolveEmptySmartAgentBridge("access.app", false)).toBe(LOCAL_BRIDGE);
			expect(resolveEmptySmartAgentBridge("localhost", false)).toBe(LOCAL_BRIDGE);
			expect(resolveEmptySmartAgentBridge("127.0.0.1", false)).toBe(LOCAL_BRIDGE);
		});

		it("does not use verifik.app in production or staging builds", () => {
			expect(resolveEmptySmartAgentBridge("access.app", true)).toBe("");
			expect(resolveEmptySmartAgentBridge("localhost", true)).toBe("");
			expect(resolveEmptySmartAgentBridge("127.0.0.1", true)).toBe("");
			expect(resolveEmptySmartAgentBridge("kyc.access.app", false)).toBe("");
			expect(resolveEmptySmartAgentBridge("access.app.evil.com", false)).toBe("");
			expect(resolveEmptySmartAgentBridge("access.verifik.co.evil.com", true)).toBe("");
			expect(resolveEmptySmartAgentBridge("staging-access.verifik.co", true)).toBe("");
			expect(resolveEmptySmartAgentBridge("not-access.verifik.co", true)).toBe("");
		});
	});

	describe("bridgeOfDashboardTheyLeft", () => {
		it("goes back to app.verifik.co only for people who came from it", () => {
			expect(bridgeOfDashboardTheyLeft("access.verifik.co", "https://app.verifik.co/")).toBe("https://app.verifik.co/bridge");
			for (const referrer of [
				"",
				"https://ai.verifik.co/",
				"http://app.verifik.co/",
				"https://app.verifik.co.evil.com/",
				"https://evil.com/?https://app.verifik.co",
				"https://app.verifik.co@evil.com/",
			]) {
				expect(bridgeOfDashboardTheyLeft("access.verifik.co", referrer)).toBe("");
			}
		});

		it("leaves the sandbox alone", () => {
			expect(bridgeOfDashboardTheyLeft("sandbox-access.verifik.co", "https://app.verifik.co/")).toBe("");
		});
	});

	describe("allowBridgeUrl", () => {
		it("drops .app bridge URLs when production is true", () => {
			expect(allowBridgeUrl(LOCAL_BRIDGE, true)).toBe("");
			expect(allowBridgeUrl("//verifik.app/bridge", true)).toBe("");
			expect(allowBridgeUrl("https://portal.verifik.app/bridge", true)).toBe("");
			expect(allowBridgeUrl("https://kyc.access.app/bridge", true)).toBe("");
			expect(allowBridgeUrl("https://access.app.evil.com/bridge", true)).toBe("https://access.app.evil.com/bridge");
			expect(bridgeUrlUsesLocalDevAppHost("https://access.app.evil.com/bridge")).toBeFalse();
			expect(isExactAccessAppHost("access.app.evil.com")).toBeFalse();
		});

		it("keeps registered bridges and local-dev .app bridges", () => {
			expect(allowBridgeUrl(PROD_BRIDGE, true)).toBe(PROD_BRIDGE);
			expect(allowBridgeUrl("https://staging.verifik.co/bridge", true)).toBe("https://staging.verifik.co/bridge");
			expect(allowBridgeUrl(LOCAL_BRIDGE, false)).toBe(LOCAL_BRIDGE);
			expect(allowBridgeUrl("", true)).toBe("");
			expect(allowBridgeUrl(undefined, true)).toBe("");
		});
	});

	describe("isAllowedExternalRedirectUrl", () => {
		it("allows web addresses and app links", () => {
			expect(isAllowedExternalRedirectUrl("https://client.example.com/done")).toBeTrue();
			expect(isAllowedExternalRedirectUrl("http://localhost:4200/callback")).toBeTrue();
			expect(isAllowedExternalRedirectUrl("myapp://done")).toBeTrue();
			expect(isAllowedExternalRedirectUrl("com.example.app:/oauth/callback")).toBeTrue();
			expect(isAllowedExternalRedirectUrl("  myapp://done  ")).toBeTrue();
		});

		it("rejects schemes that would run in the Access page", () => {
			expect(isAllowedExternalRedirectUrl("javascript:alert(1)")).toBeFalse();
			expect(isAllowedExternalRedirectUrl("JavaScript:alert(1)")).toBeFalse();
			expect(isAllowedExternalRedirectUrl("data:text/html,<script>alert(1)</script>")).toBeFalse();
			expect(isAllowedExternalRedirectUrl("vbscript:msgbox(1)")).toBeFalse();
			expect(isAllowedExternalRedirectUrl("blob:https://access.verifik.co/1")).toBeFalse();
			expect(isAllowedExternalRedirectUrl("file:///etc/passwd")).toBeFalse();
			expect(isAllowedExternalRedirectUrl("filesystem:https://access.verifik.co/temporary/x.html")).toBeFalse();
			expect(isAllowedExternalRedirectUrl("view-source:https://access.verifik.co/")).toBeFalse();
			expect(isAllowedExternalRedirectUrl("about:blank")).toBeFalse();
		});

		it("rejects empty and relative values", () => {
			expect(isAllowedExternalRedirectUrl("")).toBeFalse();
			expect(isAllowedExternalRedirectUrl("   ")).toBeFalse();
			expect(isAllowedExternalRedirectUrl(null)).toBeFalse();
			expect(isAllowedExternalRedirectUrl(undefined)).toBeFalse();
			expect(isAllowedExternalRedirectUrl("/sign-in")).toBeFalse();
			expect(isAllowedExternalRedirectUrl("done")).toBeFalse();
		});
	});
});

describe("AuthService.handleRedirect with no address on the project", () => {
	const flow = (redirectUrl = "") => ({ type: "login", integrations: { redirectUrl } }) as any;
	const emit = jasmine.createSpy("emit");
	const service = (isEmbedded = false) => new AuthService(null as any, null as any, undefined, { isEmbedded, emit } as any);

	it("keeps the person here when the project cannot open the dashboard", () => {
		expect(service().handleRedirect(flow(), "p1", "token", "login", false, { opensVerifik: false })).toBeFalse();
		expect(service().handleRedirect(flow("  "), "p1", "token", "login", false, { opensVerifik: false })).toBeFalse();
	});

	it("still hands the session to the page that embeds the sign-in", () => {
		expect(service(true).handleRedirect(flow(), "p1", "token", "login", false, { opensVerifik: false })).toBeTrue();
		expect(emit).toHaveBeenCalledWith("verifik:completed", jasmine.objectContaining({ token: "token" }));
	});
});
