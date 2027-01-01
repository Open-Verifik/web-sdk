import { ProjectFlow } from "./project-flow.class";
import { Branding, DataProtection, Project as ProjectInterface, ProjectTarget, SmartEnrollProjectFlow } from "../models/smart-enroll-project.model";
import { parseHexRgb, resolveAccessibleTextColor } from "app/modules/auth/verify/verify-style";

const LEGACY_PALE_BUTTON_COLORS = new Set(["#b2bdd3"]);

/** Older branding payloads still used by some V3 projects after migration. */
interface LegacyBranding {
    bgColor?: string;
    buttonTxtColor?: string;
    buttonColor?: string;
    logo?: string;
    rightImage?: string;
    rightBackgroundColor?: string;
    titleColor?: string;
    txtColor?: string;
}

/** Flow statuses the API refuses to register people on. */
const UNAVAILABLE_FLOW_STATUSES = new Set(["paused", "archived", "inactive", "deleted"]);

/** Lower is better: published, then usable (draft or no status), then unavailable. */
function onboardingFlowRank(flow: ProjectFlow): number {
    const status = String(flow.status || "").toLowerCase();

    if (status === "active") return 0;

    return UNAVAILABLE_FLOW_STATUSES.has(status) ? 2 : 1;
}

export class Project {
    _id?: string;
    allowedCountries?: string[];
    assignedCollection?: string;
    branding: Branding;
    client: string;
    collectionCode?: string;
    contactEmail?: string;
    createdAt?: string;
    currentStep: number;
    dataProtection: DataProtection;
    demoMode?: boolean;
    identifier?: string;
    lastStep: number;
    name: string;
    /** False when the sign-ins of this project cannot open Verifik's dashboard. Missing on an older API. */
    opensVerifik?: boolean;
    privacyUrl?: string;
    projectFlows?: ProjectFlow[];
    projectMembers?: string[];
    status: "draft" | "active" | "paused";
    target: ProjectTarget;
    termsAndConditionsUrl?: string;
    updatedAt?: string;

    constructor(data: ProjectInterface) {
        this._id = data._id;
        this.allowedCountries = data.allowedCountries;
        this.assignedCollection = data.assignedCollection;
        this.branding = this._migrateBranding(data.branding);
        this.client = data.client;
        this.collectionCode = data.collectionCode;
        this.contactEmail = data.contactEmail;
        this.createdAt = data.createdAt;
        this.currentStep = data.currentStep;
        this.dataProtection = data.dataProtection;
        this.demoMode = data.demoMode;
        this.identifier = data.identifier;
        this.lastStep = data.lastStep;
        this.name = data.name;
        this.opensVerifik = data.opensVerifik;
        this.privacyUrl = data.privacyUrl;
        this.projectMembers = data.projectMembers;
        this.status = data.status;
        this.target = data.target;
        this.termsAndConditionsUrl = data.termsAndConditionsUrl;
        this.updatedAt = data.updatedAt;

        if ("projectFlows" in data && Array.isArray(data.projectFlows)) {
            this.projectFlows = (data.projectFlows as unknown[])
                .filter((flow): flow is SmartEnrollProjectFlow => Boolean(flow) && typeof flow === "object")
                .map((flow) => new ProjectFlow(flow));
        } else if ("projectFlow" in data && data.projectFlow && typeof data.projectFlow === "object") {
            this.projectFlows = [new ProjectFlow(data.projectFlow as SmartEnrollProjectFlow)];
        } else {
            this.projectFlows = [];
        }
    }

    getOnboardingProjectFlow(): ProjectFlow | undefined {
        if (!this.projectFlows || !this.projectFlows.length) return undefined;

        const onboardingFlows = this.projectFlows.filter((flow) => flow.type === "onboarding" || flow.type === "humanAuthn");

        if (!onboardingFlows.length) return this.projectFlows[0];

        // A project can hold more than one onboarding flow (an old one that was
        // paused or left behind, next to the one the dashboard edits). Take the
        // one that can register people; among equals, the first one wins.
        let chosen = onboardingFlows[0];

        for (const flow of onboardingFlows) {
            if (onboardingFlowRank(flow) < onboardingFlowRank(chosen)) chosen = flow;
        }

        return chosen;
    }

    getLoginProjectFlow(): ProjectFlow | undefined {
        if (!this.projectFlows || !this.projectFlows.length) return undefined;

        const loginFlow = this.projectFlows.find((flow) => flow.type === "login");

        if (loginFlow) return loginFlow;

        return this.projectFlows[0];
    }

    getProjectFlowByTarget(target: "personal" | "business"): ProjectFlow | undefined {
        return this.projectFlows?.find((flow) => flow.target === target);
    }

    toJSON(): ProjectInterface {
        return {
            _id: this._id,
            allowedCountries: this.allowedCountries,
            assignedCollection: this.assignedCollection,
            branding: this.branding,
            client: this.client,
            collectionCode: this.collectionCode,
            contactEmail: this.contactEmail,
            createdAt: this.createdAt,
            currentStep: this.currentStep,
            dataProtection: this.dataProtection,
            demoMode: this.demoMode,
            identifier: this.identifier,
            lastStep: this.lastStep,
            name: this.name,
            privacyUrl: this.privacyUrl,
            projectFlows: this.projectFlows?.map((flow) => flow.toJSON()),
            projectMembers: this.projectMembers,
            status: this.status,
            target: this.target,
            termsAndConditionsUrl: this.termsAndConditionsUrl,
            updatedAt: this.updatedAt,
        };
    }

    private _migrateBranding(branding?: Branding | LegacyBranding | null): Branding {
        const defaultBranding: Branding = {
            backgroundColor: "#ffffff",
            buttonColor: "#3f3f46",
            buttonTextColor: "#ffffff",
            image: "",
            imageBackgroundColor: "#ffffff",
            logo: "",
            textColor: "#3f3f46",
            titleColor: "#3f3f46",
        };

        if (!branding || typeof branding !== "object") {
            return defaultBranding;
        }

        if ("backgroundColor" in branding) {
            const buttonColor = this._sanitizeButtonColor(branding.buttonColor, defaultBranding.buttonColor!);
            const buttonTextColor = this._sanitizeButtonTextColor(buttonColor, branding.buttonTextColor, defaultBranding.buttonTextColor!);

            return {
                backgroundColor: branding.backgroundColor || defaultBranding.backgroundColor,
                backgroundStyle: branding.backgroundStyle || null,
                buttonColor,
                buttonTextColor,
                image: branding.image || defaultBranding.image,
                imageBackgroundColor: branding.imageBackgroundColor || defaultBranding.imageBackgroundColor,
                logo: branding.logo || defaultBranding.logo,
                logoOnWhite: branding.logoOnWhite || null,
                textColor: branding.textColor || defaultBranding.textColor,
                titleColor: branding.titleColor || defaultBranding.titleColor,
            };
        }

        const legacyBranding = branding as LegacyBranding;
        const buttonColor = this._sanitizeButtonColor(legacyBranding.buttonColor, defaultBranding.buttonColor!);
        const buttonTextColor = this._sanitizeButtonTextColor(buttonColor, legacyBranding.buttonTxtColor, defaultBranding.buttonTextColor!);

        return {
            backgroundColor: legacyBranding.bgColor || defaultBranding.backgroundColor,
            buttonColor,
            buttonTextColor,
            image: legacyBranding.rightImage || defaultBranding.image,
            imageBackgroundColor: legacyBranding.rightBackgroundColor || defaultBranding.imageBackgroundColor,
            logo: legacyBranding.logo || defaultBranding.logo,
            textColor: legacyBranding.txtColor || defaultBranding.textColor,
            titleColor: legacyBranding.titleColor || defaultBranding.titleColor,
        };
    }

    private _sanitizeButtonColor(rawColor: string | undefined, fallback: string): string {
        const trimmed = String(rawColor ?? "").trim();
        if (!trimmed || LEGACY_PALE_BUTTON_COLORS.has(trimmed.toLowerCase())) {
            return fallback;
        }
        return trimmed;
    }

    private _sanitizeButtonTextColor(buttonColor: string, rawTextColor: string | undefined, fallback: string): string {
        const trimmed = String(rawTextColor ?? "").trim();
        if (!parseHexRgb(buttonColor)) {
            return trimmed || fallback;
        }
        return resolveAccessibleTextColor(buttonColor, trimmed || null, fallback);
    }
}
