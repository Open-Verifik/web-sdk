import QRCode from "qrcode";

import { Backdrop } from "../backdrop/backdrop";

/** What the product tours share. Each one draws the real pages of its product with invented people. */

export interface TourStop {
	/**
	 * Where the page's buttons lead. A key is the text of the button in the language files, or a selector if it starts
	 * with a dot. An empty stop leaves the button to the page itself.
	 */
	goes?: Record<string, string>;
	id: string;
	name: string;
	/** Where the main button leads, when it is not the next stop. */
	next?: string;
	/** Pages that only exist on one screen size. */
	only?: "computer" | "phone";
}

/** One flow of a tour, to show just that. A page can be in several. */
export interface TourChapter {
	id: string;
	name: string;
	stops: string[];
}

/** To the framed page: what to show. */
export interface TourShow {
	at: string;
	backdrop: string;
	color: string;
	type: "tour-show";
}

/** From the framed page: where a button leads (a stop, or how many stops from here), that it is ready, and the stop it has drawn. */
export type TourMessage = TourShow | { to: number | string; type: "tour-moved" } | { type: "tour-ready" } | { at: string; type: "tour-shown" };

export const TOUR_COLORS = [
	{ color: "#2642ff", name: "Blue" },
	{ color: "#0b6e4f", name: "Green" },
	{ color: "#ffb52e", name: "Amber" },
	{ color: "#16141a", name: "Black" },
];

export const TOUR_BACKDROPS: { id: Backdrop; name: string }[] = [
	{ id: "solid", name: "Solid" },
	{ id: "frost", name: "Frost" },
	{ id: "night", name: "Night glass" },
	{ id: "crystal", name: "Crystal" },
	{ id: "aurora", name: "Aurora" },
	{ id: "silk", name: "Silk" },
];

/** The listeners name it as `window:verifik-tour`. */
export const TOUR_EVENT = "verifik-tour";

const LIVE_HOSTS = new Set(["access.verifik.co", "auth.verifik.co"]);

/** The tours show invented people, so they never open on the live site. */
export const isLiveSite = (): boolean => LIVE_HOSTS.has(window.location.hostname);

/**
 * Tells the other side, the bar or the page in its frame. Both are ours and on the same address, so it goes straight to
 * the other window: something in the browser that filters `postMessage` can't leave the page behind.
 */
export const postTour = (target: Window | null | undefined, detail: TourMessage): void => {
	setTimeout(() => target?.dispatchEvent(new CustomEvent(TOUR_EVENT, { detail })));
};

export const stopsFor = <T extends TourStop>(stops: T[], isPhone: boolean): T[] =>
	stops.filter(({ only }) => !only || only === (isPhone ? "phone" : "computer"));

/** The same stop, or the next one that this screen size has. */
export const stopNear = (stops: TourStop[], id: string, isPhone: boolean): string => {
	const isShown = new Set(stopsFor(stops, isPhone).map((stop) => stop.id));
	const from = stops.findIndex((stop) => stop.id === id);

	return stops.slice(Math.max(0, from)).find((stop) => isShown.has(stop.id))?.id || stops[0].id;
};

/** Every page that this screen size has, one by one. */
export const allPages = (stops: TourStop[]): TourChapter => ({
	id: "all",
	name: "All flows",
	stops: stops.map(({ id }) => id),
});

/** The pages of a flow, in its own order. */
export const stopsOf = (chapter: TourChapter, stops: TourStop[], isPhone: boolean): TourStop[] => {
	const shown = new Map(stopsFor(stops, isPhone).map((stop) => [stop.id, stop]));

	return chapter.stops.flatMap((id) => shown.get(id) || []);
};

const wordsOf = (button: Element): string => ((button.querySelector("b, strong") || button).textContent || "").trim();

/** The stop a button of the page leads to, or null when the stop doesn't say. */
export const placeOf = (button: Element, stop: TourStop, translate: (key: string) => string): string | null => {
	const words = wordsOf(button);
	const found = Object.entries(stop.goes || {}).find(([key]) => (key.startsWith(".") ? button.matches(key) : translate(key).trim() === words));

	return found ? found[1] : null;
};

/** A real QR code as a picture. It only ever says that it is a sample. */
export const sampleQr = async (): Promise<string> => {
	const canvas = document.createElement("canvas");

	await QRCode.toCanvas(canvas, "SAMPLE OF AN INVENTED PERSON", { margin: 2, width: 440 });

	return canvas.toDataURL();
};
