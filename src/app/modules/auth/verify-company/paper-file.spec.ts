import { pageFrom, pdfFrom, problemOf, sortFiles } from "./paper-file";

const file = (name: string, type: string, content: BlobPart = "x") => new File([content], name, { type });

describe("paper files", () => {
	it("takes one PDF or some photos, never a mix", () => {
		const pdf = file("deed.pdf", "application/pdf");
		const photo = file("page.jpg", "image/jpeg");

		expect(sortFiles([pdf])).toEqual({ pdf, photos: [], problem: null });
		expect(sortFiles([photo, photo]).photos.length).toBe(2);
		expect(sortFiles([pdf, photo]).problem).toBe("kind");
		expect(sortFiles([pdf, pdf]).problem).toBe("kind");
		expect(sortFiles([file("notes.docx", "")]).problem).toBe("kind");
	});

	it("finds what is wrong before sending", async () => {
		expect(await problemOf(file("deed.pdf", "application/pdf", "%PDF-1.7 ..."))).toBeNull();
		expect(await problemOf(file("deed.pdf", "application/pdf", "<html>"))).toBe("broken");
		expect(await problemOf(file("deed.pdf", "application/pdf", new Uint8Array(9 * 1024 * 1024)))).toBe("big");
	});

	it("puts every photo in one PDF, with its table in the right place", async () => {
		const canvas = document.createElement("canvas");

		canvas.width = 3000;
		canvas.height = 1500;

		const photo = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/png"));
		const page = await pageFrom(new File([photo!], "page.png", { type: "image/png" }));
		const pdf = pdfFrom([page, page], "deed.pdf");
		const text = new TextDecoder("latin1").decode(await pdf.arrayBuffer());

		expect([page.width, page.height]).toEqual([2000, 1000]);
		expect(pdf.type).toBe("application/pdf");
		expect(text).toContain("/Count 2");
		expect(text.slice(Number(text.match(/startxref\n(\d+)/)![1])).startsWith("xref")).toBeTrue();

		const starts = [...text.matchAll(/^(\d{10}) 00000 n/gm)].map((match) => Number(match[1]));

		expect(starts.length).toBe(8);
		starts.forEach((start, index) => expect(text.slice(start).startsWith(`${index + 1} 0 obj`)).toBeTrue());
	});

	it("says no to a photo that the browser can't open", async () => {
		await expectAsync(pageFrom(file("page.jpg", "image/jpeg", "not a photo"))).toBeRejected();
	});
});
