import { MAX_PAPER_MB, PaperProblem } from "./papers-flow";

/** A photo of a page, ready to send. */
export interface PaperPage {
	bytes: Uint8Array;
	height: number;
	/** For the small picture on the page. */
	url: string;
	width: number;
}

/** Enough to read small print, and light enough for a phone's connection. */
const LONGEST_SIDE = 2000;
const PDF_WIDTH = 595;

const isPdf = (file: File): boolean => file.type === "application/pdf" || /\.pdf$/i.test(file.name);
const isPhoto = (file: File): boolean =>
	/^image\/(jpe?g|png|webp|hei[cf])$/i.test(file.type) || /\.(jpe?g|png|webp|hei[cf])$/i.test(file.name);

export const sortFiles = (files: File[]): { pdf: File | null; photos: File[]; problem: PaperProblem | null } => {
	const pdf = files.find(isPdf) || null;
	const photos = files.filter(isPhoto);

	// A paper is one PDF or some photos. Never drop a file without saying so.
	if (pdf ? files.length > 1 : photos.length !== files.length) return { pdf: null, photos: [], problem: "kind" };

	return { pdf, photos, problem: null };
};

/** What is wrong with a file before it is sent, so the person doesn't wait to find out. */
export const problemOf = async (file: File): Promise<PaperProblem | null> => {
	if (file.size > MAX_PAPER_MB * 1024 * 1024) return "big";
	if (!isPdf(file)) return null;

	const start = await file
		.slice(0, 1024)
		.text()
		.catch(() => "");

	return start.includes("%PDF-") ? null : "broken";
};

/** Turns a photo the right way up and makes it lighter. It fails if the browser can't open it. */
export const pageFrom = async (photo: File): Promise<PaperPage> => {
	const source = URL.createObjectURL(photo);

	try {
		const image = new Image();

		image.src = source;
		await image.decode();

		const scale = Math.min(1, LONGEST_SIDE / Math.max(image.naturalWidth, image.naturalHeight));
		const canvas = document.createElement("canvas");

		canvas.width = Math.round(image.naturalWidth * scale);
		canvas.height = Math.round(image.naturalHeight * scale);

		const context = canvas.getContext("2d");

		if (!context) throw new Error("no_canvas");

		// A PNG can be see-through, and a JPEG would paint that black.
		context.fillStyle = "#fff";
		context.fillRect(0, 0, canvas.width, canvas.height);
		context.drawImage(image, 0, 0, canvas.width, canvas.height);

		const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", 0.82));

		if (!blob) throw new Error("no_picture");

		return {
			bytes: new Uint8Array(await blob.arrayBuffer()),
			height: canvas.height,
			url: URL.createObjectURL(blob),
			width: canvas.width,
		};
	} finally {
		URL.revokeObjectURL(source);
	}
};

/** The engine keeps one file per paper, so the photos of its pages travel as one PDF. */
export const pdfFrom = (pages: Pick<PaperPage, "bytes" | "height" | "width">[], name: string): File => {
	const text = new TextEncoder();
	const parts: Uint8Array[] = [];
	const starts: number[] = [];
	let size = 0;

	const add = (part: Uint8Array | string): void => {
		const bytes = typeof part === "string" ? text.encode(part) : part;

		parts.push(bytes);
		size += bytes.length;
	};
	const object = (id: number, body: string, stream?: Uint8Array): void => {
		starts[id] = size;
		add(`${id} 0 obj\n${body}\n`);
		if (stream) {
			add("stream\n");
			add(stream);
			add("\nendstream\n");
		}
		add("endobj\n");
	};

	add("%PDF-1.4\n");
	object(1, "<< /Type /Catalog /Pages 2 0 R >>");
	object(2, `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_page, index) => `${3 + index * 3} 0 R`).join(" ")}] >>`);

	pages.forEach(({ bytes, height, width }, index) => {
		const id = 3 + index * 3;
		const tall = Math.round((PDF_WIDTH * height) / width);
		const drawing = text.encode(`q ${PDF_WIDTH} 0 0 ${tall} 0 0 cm /Photo Do Q`);

		object(
			id,
			`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PDF_WIDTH} ${tall}] /Contents ${id + 1} 0 R /Resources << /XObject << /Photo ${id + 2} 0 R >> >> >>`,
		);
		object(id + 1, `<< /Length ${drawing.length} >>`, drawing);
		object(
			id + 2,
			`<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${bytes.length} >>`,
			bytes,
		);
	});

	const table = size;
	const count = starts.length;

	add(`xref\n0 ${count}\n0000000000 65535 f \n`);
	for (let id = 1; id < count; id += 1) add(`${String(starts[id]).padStart(10, "0")} 00000 n \n`);
	add(`trailer\n<< /Size ${count} /Root 1 0 R >>\nstartxref\n${table}\n%%EOF\n`);

	return new File(parts as BlobPart[], name, { type: "application/pdf" });
};

export const base64Of = (file: File): Promise<string> =>
	new Promise((done, fail) => {
		const reader = new FileReader();

		reader.onload = () => done(String(reader.result || "").replace(/^data:.*?;base64,/, ""));
		reader.onerror = () => fail(reader.error);
		reader.readAsDataURL(file);
	});
