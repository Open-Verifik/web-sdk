import { Project } from "app/core/classes/project.class";

describe("Project", () => {
    it("should create an instance", () => {
        const project = new Project({
            _id: "test-project-id",
            name: "Test Project",
            client: "test-client",
            currentStep: 1,
            lastStep: 3,
            status: "active",
            target: "personal",
            branding: {
                backgroundColor: "#ffffff",
                buttonColor: "#2563eb",
                textColor: "#111827",
                titleColor: "#0f172a",
            },
            dataProtection: {
                address: "123 Main St",
                city: "Miami",
                country: "US",
                email: "privacy@example.com",
                name: "Test Company",
                postalCode: "33101",
            },
            projectFlows: [],
        });

        expect(project).toBeTruthy();
        expect(project.name).toBe("Test Project");
    });
});
