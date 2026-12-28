import { Project } from "./project.class";

const flow = (id: string, type: string, status?: string): Record<string, unknown> => ({
    _id: id,
    type,
    status,
    version: 3,
    signUpForm: { email: true },
});

const projectWith = (flows: Record<string, unknown>[]): Project =>
    new Project({ _id: "p1", name: "Demo", status: "active", projectFlows: flows } as never);

describe("Project.getOnboardingProjectFlow", () => {
    it("returns undefined when the project has no flows", () => {
        expect(projectWith([]).getOnboardingProjectFlow()).toBeUndefined();
    });

    it("skips an inactive flow left behind in favour of the draft one the dashboard edits", () => {
        const project = projectWith([flow("login", "login", "active"), flow("old", "onboarding", "inactive"), flow("new", "onboarding", "draft")]);

        expect(project.getOnboardingProjectFlow()?._id).toBe("new");
    });

    it("prefers a published flow over a draft and a paused one", () => {
        const project = projectWith([flow("paused", "onboarding", "paused"), flow("draft", "onboarding", "draft"), flow("live", "onboarding", "active")]);

        expect(project.getOnboardingProjectFlow()?._id).toBe("live");
    });

    it("keeps the first flow when several are equally usable", () => {
        const project = projectWith([flow("first", "onboarding", "active"), flow("second", "onboarding", "active")]);

        expect(project.getOnboardingProjectFlow()?._id).toBe("first");
    });

    it("still returns the only onboarding flow when it is paused, so the page can say so", () => {
        const project = projectWith([flow("login", "login", "active"), flow("only", "onboarding", "paused")]);

        expect(project.getOnboardingProjectFlow()?._id).toBe("only");
    });

    it("treats a flow without a status as usable", () => {
        const project = projectWith([flow("archived", "humanAuthn", "archived"), flow("plain", "humanAuthn")]);

        expect(project.getOnboardingProjectFlow()?._id).toBe("plain");
    });

    it("falls back to the first flow when none is an onboarding flow", () => {
        expect(projectWith([flow("login", "login", "active")]).getOnboardingProjectFlow()?._id).toBe("login");
    });
});

describe("A project that chose the v4 pages", () => {
    const v4Project = (branding: Record<string, unknown>): Project =>
        new Project({
            _id: "p1",
            name: "Demo",
            status: "active",
            branding: { backgroundColor: "#ffffff", logo: "light.png", ...branding },
            projectFlows: [{ ...flow("f1", "onboarding", "active"), onboardingSettings: { enrollmentClient: "v4", verifyStyle: "c" } }],
        } as never);

    it("stays v4 although it still has a /verify style", () => {
        expect(v4Project({}).getOnboardingProjectFlow()?.enrollmentClient).toBe("v4");
    });

    it("keeps its second logo", () => {
        expect(v4Project({ logoOnWhite: "dark.png" }).branding.logoOnWhite).toBe("dark.png");
        expect(v4Project({}).branding.logoOnWhite).toBeNull();
    });
});
