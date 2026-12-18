const FOLDER = '/assets/games';

const pictures = import.meta.glob<string>('/assets/games/*/*.{svg,png}', {
	query: '?url',
	import: 'default',
	eager: true,
});

/** The two pictures of a homepage button: a game's, by its id, or those of "all" and "favorites". */
export function findEmblem(id: string): { background: string; logo: string } {
	const background = pictures[`${FOLDER}/backgrounds/${id}.svg`];
	const logo = pictures[`${FOLDER}/logos/${id}.png`] ?? pictures[`${FOLDER}/logos/${id}.svg`];
	if (!background || !logo) throw new Error(`assets/games has no background or logo for ${id}.`);

	return { background, logo };
}
