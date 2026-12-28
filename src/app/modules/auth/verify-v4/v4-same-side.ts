const WIDTH = 32;
const HEIGHT = 20;

/** Above this, two card photos show the same side. Fronts and backs of one ID stay far below. */
const SAME_SIDE = 0.8;

/** How alike two pictures are, from -1 to 1, whatever their brightness and contrast. */
export const correlation = (first: number[], second: number[]): number => {
	const mean = (values: number[]): number => values.reduce((sum, value) => sum + value, 0) / values.length;
	const firstMean = mean(first);
	const secondMean = mean(second);
	let both = 0;
	let firstSpread = 0;
	let secondSpread = 0;

	first.forEach((value, index) => {
		const a = value - firstMean;
		const b = second[index] - secondMean;

		both += a * b;
		firstSpread += a * a;
		secondSpread += b * b;
	});

	return firstSpread && secondSpread ? both / Math.sqrt(firstSpread * secondSpread) : 0;
};

const readGrays = async (source: string): Promise<number[]> => {
	const image = new Image();

	image.src = source;
	await image.decode();

	const canvas = document.createElement("canvas");

	canvas.width = WIDTH;
	canvas.height = HEIGHT;

	const context = canvas.getContext("2d", { willReadFrequently: true });

	if (!context) return [];

	context.imageSmoothingQuality = "high";
	context.drawImage(image, 0, 0, WIDTH, HEIGHT);

	const { data } = context.getImageData(0, 0, WIDTH, HEIGHT);

	return Array.from({ length: WIDTH * HEIGHT }, (_, index) => data[index * 4] + data[index * 4 + 1] + data[index * 4 + 2]);
};

/** True when the "back" is a second photo of the front: the person hasn't turned the ID over yet. */
export const isSameSide = async (front: string | null, back: string | null): Promise<boolean> => {
	if (!front || !back) return false;

	try {
		const [first, second] = await Promise.all([readGrays(front), readGrays(back)]);

		return first.length > 0 && correlation(first, second) >= SAME_SIDE;
	} catch {
		return false;
	}
};
