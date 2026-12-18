import { games } from '@radio/catalogue/stations';
import { findEmblem } from '@radio/catalogue/emblems';
import type { StationList } from '@radio/catalogue/types';

interface Props {
	value: StationList;
	onChange: (filter: StationList) => void;
}

// Data
const OPTIONS: { filter: StationList; name: string; emblem: ReturnType<typeof findEmblem> }[] = [
	{ filter: 'all', name: 'All games', emblem: findEmblem('all') },
	...games.map((game) => ({ filter: game, name: game.name, emblem: findEmblem(game.id) })),
	{ filter: 'favorites', name: 'Favorites', emblem: findEmblem('favorites') },
];

// Buttons of our own: Grove's tags grow when picked, and its tabs hide the last games on a phone.
export function GameFilter({ value, onChange }: Props) {
	return (
		<div className="game-filter" role="group" aria-labelledby="browse">
			{OPTIONS.map(({ filter, name, emblem }) => (
				<button
					key={name}
					type="button"
					title={name}
					className="game-filter__option"
					aria-pressed={value === filter}
					onClick={() => onChange(filter)}
				>
					<img className="game-filter__background" src={emblem.background} alt="" width={128} height={128} />
					<img className="game-filter__logo" src={emblem.logo} alt={name} />
				</button>
			))}
		</div>
	);
}
