import { games, stations } from './stations';
import type { RadioStation, StationList } from '../types';

export function isInList({ key, game }: RadioStation, list: StationList, favorites: readonly string[]): boolean {
	if (list === 'all') return true;
	if (list === 'favorites') return favorites.includes(key);

	return game === list;
}

/** The station after this one in the list, or before it, going round at both ends. */
export function findNeighbour(
	station: RadioStation,
	by: 1 | -1,
	list: StationList,
	favorites: readonly string[]
): RadioStation {
	// The station itself always counts, so one that just lost its heart still knows its place.
	const queue = stations.filter((other) => other === station || isInList(other, list, favorites));

	return queue[(queue.indexOf(station) + by + queue.length) % queue.length];
}

/** What to save for a list, for `findList` to read back. */
export function getListId(list: StationList): string {
	return typeof list === 'string' ? list : list.id;
}

export function findList(id: string): StationList {
	if (id === 'favorites') return 'favorites';

	return games.find((game) => game.id === id) ?? 'all';
}
