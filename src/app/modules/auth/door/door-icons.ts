export type DoorIcon = "break" | "camera-off" | "check" | "down" | "face" | "key" | "link" | "lock" | "mail" | "no" | "phone" | "shield";

/** Line icons in a box of 24 by 24. */
export const DOOR_ICONS: Record<DoorIcon, string> = {
	break: "M20.5 12a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0ZM12 7.5V12l3 2",
	"camera-off": "M3 7.5h3M9.5 7.5H16v6M16 16.5H3v-9M16 11l5-3v8l-2.5-1.5M3 3l18 18",
	check: "M5 12.5l4.6 4.5L19 7.5",
	down: "M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0ZM12 17v4",
	face: "M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16M9 9.5v1M15 9.5v1M8.8 14.5c1.8 1.7 4.6 1.7 6.4 0",
	key: "M12 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 12h9M18 12v3.5M15 12v2.5",
	link: "M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
	lock: "M6 11h12v9H6ZM8.5 11V8a3.5 3.5 0 0 1 7 0v3",
	mail: "M3.5 6.5h17v11h-17ZM4 7l8 6 8-6",
	no: "M20.5 12a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0ZM6 6l12 12",
	phone: "M9.2 2.5h5.6A2.2 2.2 0 0 1 17 4.7v14.6a2.2 2.2 0 0 1-2.2 2.2H9.2A2.2 2.2 0 0 1 7 19.3V4.7A2.2 2.2 0 0 1 9.2 2.5ZM11 18.5h2",
	shield: "M12 3l7.5 3v5.5c0 4.6-3.2 8-7.5 9.5-4.3-1.5-7.5-4.9-7.5-9.5V6ZM9 12l2.2 2.2L15.3 10",
};

const RING_TICKS = 44;

const tick = (index: number): string => {
	const angle = (index / RING_TICKS) * Math.PI * 2;
	const point = (radius: number) => `${(150 + Math.sin(angle) * radius).toFixed(1)} ${(150 - Math.cos(angle) * radius).toFixed(1)}`;

	return `M${point(130)}L${point(145)}`;
};

/** The ring of ticks around the window, in a box of 300 by 300, filled from 0 to 1. */
export const ringPath = (progress = 1): string =>
	Array.from({ length: Math.round(Math.min(1, Math.max(0, progress)) * RING_TICKS) }, (_, index) => tick(index)).join("");

/**
 * The same ring for a head turn. Each half fills on its own, from the middle of the side to the top and bottom.
 * `left` and `right` go from 0 to 1, as seen on the screen.
 */
export const turnRingPath = (left: number, right: number): string =>
	Array.from({ length: RING_TICKS }, (_, index) => index)
		.filter((index) => {
			const angle = (index / RING_TICKS) * Math.PI * 2;
			const fill = Math.sin(angle) < -1e-9 ? left : right;

			return fill > 0 && Math.abs(Math.cos(angle)) <= fill + 1e-9;
		})
		.map(tick)
		.join("");
