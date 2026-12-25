import { Injectable } from "@angular/core";
import {
	parseOptionalSdkField,
	readSearchParams,
	sanitizeEmbedQuery,
	sanitizeParentOrigin,
	sdkEmbedConfigSchema,
	sdkLocaleSchema,
	sdkSessionIdSchema,
	sdkTokenSchema,
	sdkVendorDataSchema,
} from "app/core/validation";
import { environment } from "environments/environment";

export type VerifikEmbedMode = "modal" | "inline" | "webview" | "redirect";

export type VerifikEmbedEventName =
	| "verifik:ready"
	| "verifik:step"
	| "verifik:completed"
	| "verifik:in_review"
	| "verifik:declined"
	| "verifik:error"
	| "verifik:canceled";

export interface VerifikEmbedContext {
	embedded: boolean;
	mode: VerifikEmbedMode;
	sessionToken?: string | null;
	sessionId?: string | null;
	parentOrigin?: string | null;
	vendorData?: string | null;
	locale?: string | null;
}

export interface VerifikBridgeEnvelope {
	source: "verifik-sdk";
	version: "1.0";
	event: VerifikEmbedEventName;
	sessionId: string | null;
	sessionToken: string | null;
	timestamp: string;
	payload: Record<string, any>;
}

const EMBED_STORAGE_KEY = "verifik_embed_ctx";

@Injectable({ providedIn: "root" })
export class VerifikEmbedBridgeService {
	private _context: VerifikEmbedContext = {
		embedded: false,
		mode: "redirect",
		sessionToken: null,
		sessionId: null,
		parentOrigin: null,
		vendorData: null,
		locale: null,
	};

	constructor() {
		this._restoreFromStorage();
		this.initFromWindowLocation();
	}

	get context(): VerifikEmbedContext {
		return this._context;
	}

	get isEmbedded(): boolean {
		return Boolean(this._context.embedded || this._hasNativeBridge() || this._isInIframe());
	}

	initFromWindowLocation(search?: string): void {
		if (typeof window === "undefined") return;
		const rawSearch = search !== undefined ? search : window.location.search || "";
		const params = readSearchParams(rawSearch);
		const query = sanitizeEmbedQuery(params);
		const rawEmbed = (query.embed || query.mode || "").trim().toLowerCase();
		const sessionToken =
			params["sessionToken"] !== undefined
				? query.sessionToken || null
				: parseOptionalSdkField(sdkTokenSchema, this._context.sessionToken) || null;
		const sessionId =
			params["sessionId"] !== undefined
				? query.sessionId || null
				: parseOptionalSdkField(sdkSessionIdSchema, this._context.sessionId) || null;
		const parentOrigin =
			params["parentOrigin"] !== undefined
				? query.parentOrigin
				: sanitizeParentOrigin(this._context.parentOrigin);
		const vendorData =
			params["vendorData"] !== undefined
				? query.vendorData || null
				: parseOptionalSdkField(sdkVendorDataSchema, this._context.vendorData) || null;
		const locale =
			params["locale"] !== undefined
				? query.locale || null
				: parseOptionalSdkField(sdkLocaleSchema, this._context.locale) || null;

		const explicitEmbedded =
			rawEmbed === "1" ||
			rawEmbed === "true" ||
			rawEmbed === "modal" ||
			rawEmbed === "inline" ||
			rawEmbed === "webview";

		if (explicitEmbedded || this._hasNativeBridge() || this._isInIframe()) {
			const mode: VerifikEmbedMode =
				rawEmbed === "inline"
					? "inline"
					: rawEmbed === "webview" || this._hasNativeBridge()
						? "webview"
						: "modal";
			this.setContext({
				embedded: true,
				mode,
				sessionToken,
				sessionId,
				parentOrigin,
				vendorData,
				locale,
			});
		}
	}

	setContext(partial: Partial<VerifikEmbedContext>): void {
		this._context = {
			...this._context,
			embedded: partial.embedded !== undefined ? Boolean(partial.embedded) : this._context.embedded,
			mode: this._sanitizeMode(partial.mode !== undefined ? partial.mode : this._context.mode),
			sessionToken:
				partial.sessionToken !== undefined
					? parseOptionalSdkField(sdkTokenSchema, partial.sessionToken) || null
					: this._context.sessionToken,
			sessionId:
				partial.sessionId !== undefined
					? parseOptionalSdkField(sdkSessionIdSchema, partial.sessionId) || null
					: this._context.sessionId,
			parentOrigin:
				partial.parentOrigin !== undefined
					? sanitizeParentOrigin(partial.parentOrigin)
					: this._context.parentOrigin,
			vendorData:
				partial.vendorData !== undefined
					? parseOptionalSdkField(sdkVendorDataSchema, partial.vendorData) || null
					: this._context.vendorData,
			locale:
				partial.locale !== undefined
					? parseOptionalSdkField(sdkLocaleSchema, partial.locale) || null
					: this._context.locale,
		};
		this._persistToStorage();
	}

	clearContext(): void {
		this._context = {
			embedded: false,
			mode: "redirect",
			sessionToken: null,
			sessionId: null,
			parentOrigin: null,
			vendorData: null,
			locale: null,
		};
		try {
			sessionStorage.removeItem(EMBED_STORAGE_KEY);
		} catch (_) {
			// ignore storage restrictions
		}
	}

	emit(event: VerifikEmbedEventName, payload: Record<string, any> = {}): VerifikBridgeEnvelope {
		const envelope: VerifikBridgeEnvelope = {
			source: "verifik-sdk",
			version: "1.0",
			event,
			sessionId: this._context.sessionId || null,
			sessionToken: this._context.sessionToken || null,
			timestamp: new Date().toISOString(),
			payload: {
				...(this._context.vendorData ? { vendorData: this._context.vendorData } : {}),
				...payload,
			},
		};

		if (typeof window !== "undefined") {
			const targetOrigin = this._context.parentOrigin || "*";
			try {
				if (window.opener) {
					window.opener.postMessage(envelope, targetOrigin);
				} else if (window.parent && window.parent !== window) {
					window.parent.postMessage(envelope, targetOrigin);
				}
			} catch (_) {
				// ignore cross-origin postMessage restrictions
			}

			this._dispatchNativeBridges(envelope);
		}

		this._syncSessionEventToBackend(event, envelope.payload);
		return envelope;
	}

	private _dispatchNativeBridges(envelope: VerifikBridgeEnvelope): void {
		const win = window as any;
		const serialized = JSON.stringify(envelope);

		try {
			if (win.webkit?.messageHandlers?.verifik?.postMessage) {
				win.webkit.messageHandlers.verifik.postMessage(envelope);
			}
		} catch (_) {}

		try {
			if (win.VerifikAndroid?.postMessage) {
				win.VerifikAndroid.postMessage(serialized);
			}
		} catch (_) {}

		try {
			if (win.ReactNativeWebView?.postMessage) {
				win.ReactNativeWebView.postMessage(serialized);
			}
		} catch (_) {}

		try {
			if (win.VerifikFlutter?.postMessage) {
				win.VerifikFlutter.postMessage(serialized);
			}
		} catch (_) {}
	}

	private _syncSessionEventToBackend(event: VerifikEmbedEventName, payload: Record<string, any>): void {
		const token = this._context.sessionToken;
		if (!token || typeof fetch !== "function") return;

		const eventMap: Record<VerifikEmbedEventName, string | null> = {
			"verifik:ready": null,
			"verifik:step": "step",
			"verifik:completed": "completed",
			"verifik:in_review": "in_review",
			"verifik:declined": "declined",
			"verifik:canceled": "canceled",
			"verifik:error": null,
		};

		const mapped = eventMap[event];
		if (!mapped) return;

		try {
			const apiBase = (environment.apiUrl || "").replace(/\/+$/, "");
			const url = `${apiBase}/v3/sessions/public/${encodeURIComponent(token)}/events`;
			void fetch(url, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					event: mapped,
					step: payload?.step ? String(payload.step) : undefined,
					linkedRecordId: payload?.linkedRecordId ? String(payload.linkedRecordId) : undefined,
					decision: payload?.status ? { status: payload.status } : undefined,
				}),
				keepalive: true,
			}).catch(() => {});
		} catch (_) {}
	}

	private _hasNativeBridge(): boolean {
		if (typeof window === "undefined") return false;
		const win = window as any;
		return Boolean(
			win.ReactNativeWebView ||
				win.webkit?.messageHandlers?.verifik ||
				win.VerifikAndroid ||
				win.VerifikFlutter
		);
	}

	private _isInIframe(): boolean {
		if (typeof window === "undefined") return false;
		try {
			return window.self !== window.top;
		} catch (_) {
			return true;
		}
	}

	private _sanitizeMode(mode: unknown): VerifikEmbedMode {
		return mode === "inline" || mode === "webview" || mode === "redirect" || mode === "modal" ? mode : "modal";
	}

	private _persistToStorage(): void {
		try {
			sessionStorage.setItem(EMBED_STORAGE_KEY, JSON.stringify(this._context));
		} catch (_) {}
	}

	private _restoreFromStorage(): void {
		try {
			const raw = sessionStorage.getItem(EMBED_STORAGE_KEY);
			if (!raw) return;
			const parsed = JSON.parse(raw);
			const restored = sdkEmbedConfigSchema.safeParse({
				...this._context,
				...(parsed && typeof parsed === "object" ? parsed : {}),
			});
			if (restored.success) {
				this._context = {
					embedded: restored.data.embedded,
					mode: restored.data.mode,
					sessionToken: restored.data.sessionToken ?? null,
					sessionId: restored.data.sessionId ?? null,
					parentOrigin: restored.data.parentOrigin ?? null,
					vendorData: restored.data.vendorData ?? null,
					locale: restored.data.locale ?? null,
				};
			} else if (parsed && typeof parsed === "object") {
				this.setContext(parsed);
			}
		} catch (_) {}
	}
}
