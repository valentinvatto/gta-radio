import { games } from './stations';
import type { RadioStation } from '../types';

// Constants
const shortNames = new Map(games.map(({ shortName }) => [simplify(shortName), shortName]));

// Functions
/** Finds a station by its name or game. Spaces and dashes don't count: "kdst" finds K-DST. */
export function matchesSearch({ name, game }: RadioStation, query: string): boolean {
	const wanted = simplify(query);
	const texts = [name, game.name, game.shortName];

	// A game's whole name counts only as whole words: "GTA V" is not the start of "GTA VI".
	const shortName = shortNames.get(wanted);
	if (shortName) return texts.some((text) => spaceWords(text).includes(spaceWords(shortName)));

	return texts.some((text) => simplify(text).includes(wanted));
}

// Internals
function simplify(text: string): string {
	return text.toLowerCase().replaceAll(/[^\p{L}\p{N}]/gu, '');
}

/** "K-DST" becomes " k dst ", so a word can be told from a part of one. */
function spaceWords(text: string): string {
	return ` ${text
		.toLowerCase()
		.replaceAll(/[^\p{L}\p{N}]+/gu, ' ')
		.trim()} `;
}
