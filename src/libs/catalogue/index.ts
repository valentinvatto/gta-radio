import { SERIES } from './parts/series';
import type { Game, RadioStation, Station } from './types';

// Constants
const ARCHIVE = 'https://archive.org';

export const GAMES: Game[] = SERIES.flatMap((series) => series.games);

/** By game, in the catalogue's order, then by name. */
export const STATIONS: RadioStation[] = GAMES.flatMap((game) =>
	game.stations.map((station) => buildRadioStation(game, station)).sort((a, b) => a.name.localeCompare(b.name, 'en'))
);

/** The collection's page on archive.org, where its files can be downloaded. */
export function getArchivePage(game: Game): string {
	return `${ARCHIVE}/details/${game.archiveItem}`;
}

export function getLogoUrl(game: Game): string {
	return `/assets/games/logos/${game.id}.png`;
}

export function getBackgroundUrl(game: Game): string {
	return `/assets/games/backgrounds/${game.id}.svg`;
}

function buildRadioStation(game: Game, station: Station): RadioStation {
	return {
		...station,
		key: `${game.id}/${station.id}`,
		game,
		streamUrl: `${ARCHIVE}/download/${game.archiveItem}/${encodeURIComponent(station.file)}`,
		coverUrl: `/assets/stations/${game.id}/${station.id}.svg`,
	};
}
