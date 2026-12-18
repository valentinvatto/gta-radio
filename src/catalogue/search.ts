import type { RadioStation } from './types';

/** Finds a station by its name, game or genre. Spaces and dashes don't count: "kdst" finds K-DST. */
export function matchesSearch({ name, genre, game }: RadioStation, query: string): boolean {
	const wanted = simplify(query);

	return [name, genre, game.name, game.shortName].some((text) => simplify(text).includes(wanted));
}

// Internals
function simplify(text: string): string {
	return text.toLowerCase().replaceAll(/[^\p{L}\p{N}]/gu, '');
}
