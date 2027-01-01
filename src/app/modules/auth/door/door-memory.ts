export type DoorWay = "face" | "passkey" | "code" | "link";

export interface DoorContact {
	countryCode?: string;
	email?: string;
	phone?: string;
}

const STYLE = "door";
const STYLE_KEY = "verifik_sign_in_style";
const LINK_KEY = "verifik_sign_in_link_style";
const WAYS: DoorWay[] = ["face", "passkey", "code", "link"];

const designKey = (projectId: string) => `verifik_sign_in_design_${projectId}`;
const wayKey = (projectId: string) => `verifik_sign_in_way_${projectId}`;
const contactKey = (projectId: string) => `verifik_sign_in_contact_${projectId}`;

/** Browsers can refuse storage. Signing in never depends on it. */
const read = (area: () => Storage, key: string): string | null => {
	try {
		return area().getItem(key);
	} catch {
		return null;
	}
};

const write = (area: () => Storage, key: string, value: string | null): void => {
	try {
		if (value === null) area().removeItem(key);
		else area().setItem(key, value);
	} catch {
		// Nothing to do: the page works without it.
	}
};

const session = () => sessionStorage;
const local = () => localStorage;

/** The design the project saved decides, unless this tab was opened with `?style=`. */
export const isDoorOn = (style: string | null | undefined, design?: string | null): boolean => {
	const asked = String(style ?? "").trim().toLowerCase();

	if (asked) write(session, STYLE_KEY, asked);

	return (asked || read(session, STYLE_KEY) || design) === STYLE;
};

/** Kept for the pages that open before their project is loaded, so they don't start in the other design. */
export const keepDesign = (projectId: string, design: string | null | undefined): void =>
	write(session, designKey(projectId), design || null);

export const knownDesign = (projectId: string): string | null => read(session, designKey(projectId));

/** An emailed link opens in a new tab, so the style has to be kept outside this one. */
export const keepDoorForLink = (): void => write(local, LINK_KEY, STYLE);

export const isDoorOnForLink = (style: string | null | undefined): boolean => {
	if (!style && read(local, LINK_KEY) === STYLE) {
		write(local, LINK_KEY, null);

		return isDoorOn(STYLE);
	}

	return isDoorOn(style);
};

/** The way this browser got in last time, so a returning person needs one action. */
export const rememberedWay = (projectId: string): DoorWay | null => {
	const way = read(local, wayKey(projectId)) as DoorWay;

	return WAYS.includes(way) ? way : null;
};

export const rememberWay = (projectId: string, way: DoorWay): void => write(local, wayKey(projectId), way);

export const forgetPerson = (projectId: string): void => {
	write(local, wayKey(projectId), null);
	write(local, "defaultEmail", null);
	write(local, "defaultPhone", null);
};

/** For shared computers: the project doesn't want anyone to be greeted. */
export const isGreetingOn = (login: { rememberLastSignIn?: boolean } | null | undefined): boolean => login?.rememberLastSignIn !== false;

/** The face step is another page. The contact waits here and is only kept once the person is in. */
export const holdContact = (projectId: string, contact: DoorContact): void =>
	write(session, contactKey(projectId), JSON.stringify(contact));

export const dropHeldContact = (projectId: string): void => write(session, contactKey(projectId), null);

export const keepHeldContact = (projectId: string): void => {
	const raw = read(session, contactKey(projectId));

	dropHeldContact(projectId);

	if (!raw) return;

	try {
		const { countryCode, email, phone } = JSON.parse(raw) as DoorContact;

		if (email) write(local, "defaultEmail", email);
		if (countryCode && phone) {
			write(local, "defaultCountryCode", countryCode);
			write(local, "defaultPhone", phone);
		}
	} catch {
		// A broken value only means the person types their contact again.
	}
};
