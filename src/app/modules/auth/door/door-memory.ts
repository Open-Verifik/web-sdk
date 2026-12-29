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

/** `?style=door` turns the door on for this tab. Any other style turns it off. */
export const isDoorOn = (style: string | null | undefined): boolean => {
	const asked = String(style ?? "").trim().toLowerCase();

	if (asked) write(session, STYLE_KEY, asked === STYLE ? STYLE : null);

	return asked ? asked === STYLE : read(session, STYLE_KEY) === STYLE;
};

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

/** The face step is another page. The contact waits here and is only kept once the person is in. */
export const holdContact = (projectId: string, contact: DoorContact): void =>
	write(session, contactKey(projectId), JSON.stringify(contact));

export const keepHeldContact = (projectId: string): void => {
	const raw = read(session, contactKey(projectId));

	write(session, contactKey(projectId), null);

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
