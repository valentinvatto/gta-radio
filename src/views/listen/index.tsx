// Components
import { ListHeader } from './components/listHeader';
import { NoStations } from './components/noStations';
import { StationGrid } from './components/stationGrid';

// Dependencies
import { useFavorites } from '@/hooks/useFavorites';
import { listStations } from '@/libs/catalogue/lists';
import { matchesSearch } from '@/libs/catalogue/search';
import { useBrowsing } from './hooks/useBrowsing';

export function ListenView() {
	const { list, search, setSearch } = useBrowsing();
	const favorites = useFavorites();

	const shownList = search ? 'all' : list; // A search looks everywhere.
	const stations = listStations(shownList, favorites).filter((station) => matchesSearch(station, search));

	return (
		<div className="view">
			<ListHeader list={shownList} count={stations.length} search={search} onSearch={setSearch} />
			{stations.length === 0 ? (
				<NoStations list={list} isSearch={search !== ''} />
			) : (
				<StationGrid stations={stations} list={shownList} isLarge={stations.length < 9} />
			)}
		</div>
	);
}
