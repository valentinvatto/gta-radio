import { STATIONS } from './catalogue';
import { findList, getListId } from './catalogue/lists';
import type { RadioStation, StationList } from './catalogue/types';

export interface Browsing {
	list: StationList;
	/** Empty when nobody is searching. A search looks everywhere and leaves the list as it was. */
	search: string;
	/** From 1. It may be past the last page: an old link, or a list that got shorter. */
	page: number;
}

export function readBrowsing(params: URLSearchParams): Browsing {
	const page = Number(params.get('page'));

	return {
		// A shared link names only its station, and opens among the others from its game.
		list: findList(params.get('list')) ?? readStation(params)?.game ?? 'all',
		search: params.get('search') ?? '',
		page: Number.isInteger(page) && page > 0 ? page : 1,
	};
}

/** The station a link or a reload asks for, if the address has one. */
export function readStation(params: URLSearchParams): RadioStation | undefined {
	const key = params.get('station');

	return STATIONS.find((station) => station.key === key);
}

/** The Listen page's address, without what `readBrowsing` would work out by itself. */
export function buildAddress(
	{ list = 'all', search = '', page = 1 }: Partial<Browsing>,
	station: RadioStation | null = null
): string {
	const parts: string[] = [];
	if (list !== (station?.game ?? 'all')) parts.push(`list=${getListId(list)}`);
	if (search) parts.push(`search=${encodeURIComponent(search)}`);
	if (page > 1) parts.push(`page=${page}`);
	if (station) parts.push(`station=${station.key}`);

	return parts.length > 0 ? `/?${parts.join('&')}` : '/';
}

export function getStationLink(station: RadioStation): string {
	return `${window.location.origin}${buildAddress({ list: station.game }, station)}`;
}
