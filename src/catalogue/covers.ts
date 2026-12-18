// Constants
const FOLDER = '/assets/stations';
const STAND_IN = `${FOLDER}/standIn.svg`; // A station is playable before anyone has drawn its cover.

const covers = import.meta.glob<string>('/assets/stations/**/*.{svg,png,webp,avif}', {
	query: '?url',
	import: 'default',
	eager: true,
});

// Keyed by path without extension, so a drawing can be swapped for a photo.
const addresses = new Map(Object.entries(covers).map(([path, address]) => [removeExtension(path), address]));

// Functions
export function findCover(gameId: string, stationId: string): string {
	return addresses.get(`${FOLDER}/${gameId}/${stationId}`) ?? covers[STAND_IN];
}

// Internals
function removeExtension(path: string): string {
	return path.slice(0, path.lastIndexOf('.'));
}
