import type { RadioStation, StationList } from '@/libs/catalogue/types';
import { StationCard } from './stationCard';

interface Props {
	stations: RadioStation[];
	list: StationList;
	/** For a short list, which has room for larger cards. */
	isLarge: boolean;
}

export function StationGrid({ stations, list, isLarge }: Props) {
	return (
		<ul className={`station-grid ${isLarge ? 'station-grid--large' : ''}`}>
			{stations.map((station) => (
				<li key={station.key} className="station-grid__item">
					<StationCard station={station} list={list} />
				</li>
			))}
		</ul>
	);
}
