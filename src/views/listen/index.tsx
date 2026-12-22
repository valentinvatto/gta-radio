// Components
import { ListHeader } from './components/listHeader';
import { NoStations } from './components/noStations';
import { StationGrid } from './components/stationGrid';
import { StationPages } from './components/stationPages';

// Dependencies
import { useFavorites } from '@/hooks/useFavorites';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { listStations } from '@/libs/catalogue/lists';
import { matchesSearch } from '@/libs/catalogue/search';
import { useBrowsing } from './hooks/useBrowsing';

// Constants
const PAGE_SIZE = 10;
const PAGED_FROM = '(min-width: 1024px)'; // Where the library column appears; a narrower window just scrolls.

export function ListenView() {
	const { list, search, page, setSearch } = useBrowsing();
	const favorites = useFavorites();
	const isPaged = useMediaQuery(PAGED_FROM);

	const shownList = search ? 'all' : list; // A search looks everywhere.
	const stations = listStations(shownList, favorites).filter((station) => matchesSearch(station, search));
	const pageCount = isPaged ? Math.ceil(stations.length / PAGE_SIZE) : 1;
	const shownPage = Math.max(1, Math.min(page, pageCount));
	const start = (shownPage - 1) * PAGE_SIZE;

	return (
		<div className="view">
			<ListHeader list={shownList} count={stations.length} search={search} onSearch={setSearch} />
			{stations.length === 0 ? (
				<NoStations list={list} isSearch={search !== ''} />
			) : (
				<StationGrid
					stations={isPaged ? stations.slice(start, start + PAGE_SIZE) : stations}
					list={shownList}
					isLarge={stations.length < 9}
				/>
			)}
			{pageCount > 1 && (
				<StationPages
					browsing={{ list, search, page: shownPage }}
					pageCount={pageCount}
					range={`${start + 1}–${Math.min(start + PAGE_SIZE, stations.length)} of ${stations.length} stations`}
				/>
			)}
		</div>
	);
}
