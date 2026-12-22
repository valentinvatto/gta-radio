import { useLocation } from 'react-router';
import { readBrowsing } from '@/libs/address';
import type { StationList } from '@/libs/catalogue/types';

/** The list the Listen page shows; null on any other page. */
export function useCurrentList(): StationList | null {
	const { pathname, search } = useLocation();
	if (pathname !== '/') return null;

	const browsing = readBrowsing(new URLSearchParams(search));

	return browsing.search ? 'all' : browsing.list; // A search looks through every station.
}
