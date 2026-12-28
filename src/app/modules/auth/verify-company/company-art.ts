import { SealKey, SealState } from "./company-flow";

export const SEAL_SHAPE =
	"M43.8 24Q45.6 28.3 42.3 31.6Q42.3 36.2 38 38Q36.2 42.3 31.6 42.3Q28.3 45.6 24 43.8Q19.7 45.6 16.4 42.3Q11.8 42.3 10 38Q5.7 36.2 5.7 31.6Q2.4 28.3 4.2 24Q2.4 19.7 5.7 16.4Q5.7 11.8 10 10Q11.8 5.7 16.4 5.7Q19.7 2.4 24 4.2Q28.3 2.4 31.6 5.7Q36.2 5.7 38 10Q42.3 11.8 42.3 16.4Q45.6 19.7 43.8 24Z";

export const SEAL_ICONS: Record<SealKey, string> = {
	company: "M5 21V5.5A1.5 1.5 0 0 1 6.5 4h7A1.5 1.5 0 0 1 15 5.5V21M15 10h3.5A1.5 1.5 0 0 1 20 11.5V21M3 21h18M8.5 8h3M8.5 12h3M8.5 16h3",
	owners: "M12 4a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM5 15.5a2.3 2.3 0 1 0 0 4.6 2.3 2.3 0 0 0 0-4.6ZM19 15.5a2.3 2.3 0 1 0 0 4.6 2.3 2.3 0 0 0 0-4.6ZM12 9v3.5M5 15.5v-3h14v3",
	papers: "M6 3.5h8l4.5 4.5v12.5H6ZM14 3.5V8h4.5M9 12.5h6M9 16h6",
	you: "M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16M9 9.5v1M15 9.5v1M8.8 14.5c1.8 1.7 4.6 1.7 6.4 0",
};

export const ICONS = {
	alert: "M12 4 2.8 19.5h18.4ZM12 10v4.5M12 17v.01",
	back: "M19 12H5M11 6l-6 6 6 6",
	camera: "M4 8h3.5L9 5.5h6L16.5 8H20v11H4ZM12 10a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z",
	check: "M5 12.5l4.6 4.5L19 7.5",
	clock: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM12 7.5V12l3 2",
	forward: "M5 12h14M13 6l6 6-6 6",
	id: "M3 6h18v12H3ZM8.5 12a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM5.8 15.3c.4-1.3 1.4-2 2.7-2s2.3.7 2.7 2M14 10h4M14 13.5h3",
	lock: "M6 11h12v9H6ZM8.5 11V8a3.5 3.5 0 0 1 7 0v3",
	mail: "M3.5 6h17v12h-17ZM4 6.5l8 6.5 8-6.5",
	remove: "M6 6l12 12M18 6 6 18",
	upload: "M12 16V4.5M7 9l5-5 5 5M4.5 15.5V20h15v-4.5",
};

/** What a seal shows: its check, a clock while its source hasn't answered, or a tick. */
export const sealIconOf = (key: SealKey, state: SealState = "empty"): string => {
	if (state === "done") return ICONS.check;

	return state === "waiting" ? ICONS.clock : SEAL_ICONS[key];
};
