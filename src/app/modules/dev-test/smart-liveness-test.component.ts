import { CommonModule } from "@angular/common";
import { Component, OnDestroy, OnInit } from "@angular/core";
import { Subject } from "rxjs";

import { KYCService } from "../auth/kyc.service";
import { AppRegistration, ImageScan } from "../auth/project";
import { SmartEnrollService } from "../auth/smart-enroll/smart-enroll.service";
import { SmartLivenessComponent } from "../auth/smart-enroll/smart-liveness/smart-liveness.component";
import { Project } from "app/core/classes/project.class";
import { ProjectFlow } from "app/core/classes/project-flow.class";
import { PasswordlessService } from "../auth/passwordless.service";

@Component({
    imports: [CommonModule, SmartLivenessComponent],
    selector: "smart-liveness-test",
    standalone: true,
    template: `
        <div class="fixed inset-0 bg-gray-100">
            <div class="absolute top-4 left-4 right-4 z-50">
                <div class="bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg">
                    <h1 class="text-lg font-bold">🧪 DEVELOPMENT TEST MODE</h1>
                    <p class="text-sm">Testing Smart Liveness Component in Isolation</p>
                </div>
            </div>

            <div class="absolute top-20 left-4 z-50">
                <div class="bg-white p-3 rounded-lg shadow-lg">
                    <h3 class="font-semibold mb-2">Test Controls</h3>
                    <button (click)="resetTest()" class="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600">Reset Test</button>
                    <div class="mt-2 text-xs text-gray-600">
                        <p>Attempts: {{ attempts }}</p>
                        <p>Last result: {{ lastResult || "None" }}</p>
                    </div>
                </div>
            </div>

            <smart-liveness
                (onImageScan)="onImageScan($event)"
                [successfulUpload]="successfulUploadSubject.asObservable()"
                [retry]="retrySubject.asObservable()"
            ></smart-liveness>

            <div class="absolute bottom-4 left-4 right-4 z-50" *ngIf="lastImageScan">
                <div class="bg-green-100 border border-green-400 p-3 rounded-lg">
                    <h3 class="font-semibold text-green-800">✅ Capture Successful!</h3>

                    <p class="text-sm text-green-700">Image captured successfully. Check console for details.</p>

                    <button (click)="resetTest()" class="mt-2 bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600">
                        Test Again
                    </button>
                </div>
            </div>
        </div>
    `,
    styles: [
        `
            :host {
                display: block;
                height: 100vh;
                width: 100vw;
            }
        `,
    ],
})
export class SmartLivenessTestComponent implements OnInit, OnDestroy {
    successfulUploadSubject: Subject<void> = new Subject<void>();
    retrySubject: Subject<void> = new Subject<void>();
    private _uploadTimer: ReturnType<typeof setTimeout> | null = null;

    attempts = 0;
    lastResult: string | null = null;
    lastImageScan: ImageScan | null = null;

    constructor(private _smartEnrollService: SmartEnrollService, private _kycService: KYCService, private _passwordlessService: PasswordlessService) {
        this.setupMockData();
    }

    ngOnInit(): void {}

    ngOnDestroy(): void {
        if (this._uploadTimer) clearTimeout(this._uploadTimer);
        this.successfulUploadSubject.complete();
        this.retrySubject.complete();
    }

    private setupMockData(): void {
        const mockProject = new Project({
            _id: "test-project",
            client: "test-client",
            currentStep: 1,
            lastStep: 3,
            name: "Test Project",
            status: "active",
            target: "personal",
            projectFlows: [
                {
                    _id: "test-project-flow",
                    client: "test-client",
                    project: "test-project",
                    status: "active",
                    type: "onboarding",
                    target: "personal",
                    version: 3,
                    steps: {
                        liveness: "mandatory",
                        document: "skip",
                    },
                    liveness: {
                        minScore: 0.7,
                        attemptLimit: 3,
                        searchMinScore: 0.85,
                        searchMode: "FAST",
                    },
                    signUpForm: {
                        additionalFields: [],
                        allowAdditionalFields: false,
                        email: false,
                        emailGateway: "none",
                        fullName: false,
                        fullNameStyle: "together",
                        phone: false,
                        phoneGateway: "none",
                        showPrivacyNotice: false,
                        showTermsAndConditions: false,
                    },
                    documents: {
                        attemptLimit: 3,
                        criminalHistoryVerification: false,
                        documentTypes: [],
                        informationVerification: false,
                        screening: false,
                        verificationMethods: ["scan", "upload"],
                    },
                    integrations: {
                        redirectUrl: "",
                        strategy: "none",
                    },
                },
            ],
            branding: {
                backgroundColor: "#ffffff",
                buttonColor: "#3b82f6",
                buttonTextColor: "#ffffff",
                titleColor: "#1f2937",
            },
            dataProtection: {
                address: "123 Test St",
                city: "Test City",
                country: "US",
                email: "test@example.com",
                name: "Test Company",
                postalCode: "12345",
            },
        });

        // Mock app registration
        const mockAppRegistration: AppRegistration = {
            _id: "test-registration",
            biometricValidation: null,
            compareFaceVerification: null,
            documentValidation: null,
            face: null,
            person: {},
        } as AppRegistration;

        // Set up the services with mock data
        this._passwordlessService.currentProject = mockProject;
        this._kycService.appRegistration = mockAppRegistration;

        // Initialize smart enroll service store with proper structure
        this._smartEnrollService.store.biometric.attempts = 0;
        this._smartEnrollService.store.biometric.remaining = 3;
        this._smartEnrollService.store.biometric.limit = 3;
        this._smartEnrollService.store.document.attempts = 0;
        this._smartEnrollService.store.document.remaining = 3;
        this._smartEnrollService.store.document.limit = 3;
    }

    onImageScan(imageScan: ImageScan): void {
        this.attempts++;
        this.lastImageScan = imageScan;
        this.lastResult = "Success";

        if (this._uploadTimer) clearTimeout(this._uploadTimer);
        this._uploadTimer = setTimeout(() => {
            this.successfulUploadSubject.next();
        }, 1000);
    }

    resetTest(): void {
        this.lastResult = null;
        this.lastImageScan = null;
        this.retrySubject.next();
    }
}
