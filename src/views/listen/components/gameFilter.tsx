import type { Filter } from '../types';
import { Heart, RadioTower } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { games } from '@radio/catalogue/stations';

interface Props {
	value: Filter;
	onChange: (filter: Filter) => void;
}

type Option = { filter: Filter; label: string; icon: LucideIcon };

// Constants
const OPTIONS: Option[] = [
	{ filter: 'all', label: 'All games', icon: RadioTower },
	...games.map((game) => ({ filter: game, label: game.shortName, icon: game.icon })),
	{ filter: 'favorites', label: 'Favorites', icon: Heart },
];

// Buttons of our own: Grove's tags grow when picked, and its tabs hide the last games on a phone.
export function GameFilter({ value, onChange }: Props) {
	return (
		<div className="game-filter" role="group" aria-labelledby="browse">
			{OPTIONS.map(({ filter, label, icon: Icon }) => (
				<button
					key={label}
					type="button"
					className="game-filter__option"
					aria-pressed={filter === value}
					onClick={() => onChange(filter)}
				>
					<Icon size="1.25em" aria-hidden="true" />
					{label}
				</button>
			))}
		</div>
	);
}
