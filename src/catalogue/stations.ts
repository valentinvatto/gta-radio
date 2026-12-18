import { catalogue } from '.';
import { findCover } from './covers';
import type { Game, RadioStation, Station } from './types';

// Constants
const ARCHIVE = 'https://archive.org';

export const games: Game[] = catalogue.flatMap((series) => series.games);

// By game, in the catalogue's order, then by name.
export const stations: RadioStation[] = games.flatMap((game) =>
	game.stations.map((station) => buildRadioStation(game, station)).sort((a, b) => a.name.localeCompare(b.name, 'en'))
);

// Functions
/** The station `step` places further, going round at both ends. */
export function findNeighbour(station: RadioStation, step: number): RadioStation {
	const index = stations.indexOf(station) + step;

	return stations[(index + stations.length) % stations.length];
}

/** The collection's page on archive.org, where its files can be downloaded. */
export function getArchivePage(game: Game): string {
	return `${ARCHIVE}/details/${game.archiveItem}`;
}

// Internals
function buildRadioStation(game: Game, station: Station): RadioStation {
	return {
		...station,
		key: `${game.id}/${station.id}`,
		game,
		streamUrl: `${ARCHIVE}/download/${game.archiveItem}/${encodeURIComponent(station.file)}`,
		coverUrl: findCover(game.id, station.id),
	};
}
