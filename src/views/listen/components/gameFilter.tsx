import { games } from '@radio/libs/catalogue/parts/stations';
import type { StationList } from '@radio/libs/catalogue/types';

interface Props {
	value: StationList;
	onChange: (filter: StationList) => void;
}

// Data
const PICTURES = '/assets/games';
const OPTIONS: { filter: StationList; id: string; name: string; logo: string }[] = [
	{ filter: 'all', id: 'all', name: 'All games', logo: 'all.svg' },
	...games.map((game) => ({ filter: game, id: game.id, name: game.name, logo: `${game.id}.png` })),
	{ filter: 'favorites', id: 'favorites', name: 'Favorites', logo: 'favorites.svg' },
];

// Buttons of our own: Grove's tags grow when picked, and its tabs hide the last games on a phone.
export function GameFilter({ value, onChange }: Props) {
	return (
		<div className="game-filter" role="group" aria-labelledby="browse">
			{OPTIONS.map(({ filter, id, name, logo }) => (
				<button
					key={id}
					type="button"
					title={name}
					className="game-filter__option"
					aria-pressed={value === filter}
					onClick={() => onChange(filter)}
				>
					<img
						className="game-filter__background"
						src={`${PICTURES}/backgrounds/${id}.svg`}
						alt=""
						width={128}
						height={128}
					/>
					<img className="game-filter__logo" src={`${PICTURES}/logos/${logo}`} alt={name} />
				</button>
			))}
		</div>
	);
}
