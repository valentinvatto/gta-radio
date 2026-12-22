import { Heart, SearchX } from 'lucide-react';
import { Link } from 'react-router';
import { usePlayer } from '@/hooks/usePlayer';
import { buildAddress } from '@/libs/address';
import type { StationList } from '@/libs/catalogue/types';

interface Props {
	/** The list to go back to after a search. */
	list: StationList;
	isSearch: boolean;
}

export function NoStations({ list, isSearch }: Props) {
	const { station } = usePlayer();

	const Icon = isSearch ? SearchX : Heart;

	return (
		<div className="no-stations">
			<Icon className="no-stations__icon" aria-hidden="true" />
			<h2 className="no-stations__title">{isSearch ? 'Just static' : 'No favorites yet'}</h2>
			<p>
				{isSearch
					? 'Nothing here by that name. Try the name of a game.'
					: 'Press the heart on a station. It will wait for you here.'}
			</p>
			<Link className="button is-primary" to={buildAddress({ list: isSearch ? list : 'all' }, station)}>
				{isSearch ? 'Clear the search' : 'Show all stations'}
			</Link>
		</div>
	);
}
