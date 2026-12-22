import { GAMES, STATIONS } from '.';
import type { RadioStation, StationList } from './types';

export function listStations(list: StationList, favorites: readonly string[]): RadioStation[] {
	return STATIONS.filter((station) => isInList(station, list, favorites));
}

/** The station after this one in the list, or before it, going round at both ends. */
export function findNeighbour(
	station: RadioStation,
	by: 1 | -1,
	list: StationList,
	favorites: readonly string[]
): RadioStation {
	// The station itself always counts, so one that just lost its heart still knows its place.
	const queue = STATIONS.filter((other) => other === station || isInList(other, list, favorites));

	return queue[(queue.indexOf(station) + by + queue.length) % queue.length];
}

/** What stands for a list in the address and in what is saved, for `findList` to read back. */
export function getListId(list: StationList): string {
	return typeof list === 'string' ? list : list.id;
}

export function findList(id: string | null): StationList | undefined {
	if (id === 'all' || id === 'favorites') return id;

	return GAMES.find((game) => game.id === id);
}

export function getListName(list: StationList): string {
	if (list === 'all') return 'All stations';
	if (list === 'favorites') return 'Favorites';

	return list.shortName;
}

function isInList({ key, game }: RadioStation, list: StationList, favorites: readonly string[]): boolean {
	if (list === 'all') return true;
	if (list === 'favorites') return favorites.includes(key);

	return game === list;
}
