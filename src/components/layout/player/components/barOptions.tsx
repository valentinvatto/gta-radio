import { Heart, Radio, Share2, SkipBack } from 'lucide-react';

// Components
import { PlayerTimes } from './playerTimes';
import { SeekSlider } from './seekSlider';
import { VolumeSlider } from './volumeSlider';

// Dependencies
import { useFavorites } from '@/hooks/useFavorites';
import { usePlayer } from '@/hooks/usePlayer';
import { toggleFavorite } from '@/libs/favorites';

// Types
import type { RadioStation } from '@/libs/catalogue/types';
import type { Seeking } from '../types';

interface Props {
	station: RadioStation;
	seeking: Seeking;
	onShare: () => void;
}

/** What the bar has no room for. Most of it only on a phone. */
export function BarOptions({ station, seeking, onShare }: Props) {
	const { isLive, isStarting, setLive, step } = usePlayer();
	const isFavorite = useFavorites().includes(station.key);

	function handleLive() {
		if (!isStarting) setLive(!isLive); // Where live is on the recording isn't known yet.
	}

	return (
		<>
			<div className="player-options__station is-hidden-tablet">
				<p className="player-options__name">{station.name}</p>
				<p className="player-options__game">{station.game.name}</p>
				<SeekSlider seeking={seeking} />
				<div className="player-options__times">
					<PlayerTimes position={seeking.position} isShownLive />
				</div>
			</div>
			<button type="button" className="dropdown-item is-hidden-tablet" onClick={() => step(-1)}>
				<SkipBack aria-hidden="true" />
				Previous station
			</button>
			<button
				type="button"
				className="dropdown-item favorite-button is-hidden-tablet"
				aria-pressed={isFavorite}
				onClick={() => toggleFavorite(station.key)}
			>
				<Heart aria-hidden="true" />
				Love this station
				<span className="player-options__state" aria-hidden="true">
					{isFavorite ? 'Loved' : ''}
				</span>
			</button>
			<button
				type="button"
				className="dropdown-item is-hidden-tablet"
				aria-disabled={isStarting || undefined}
				onClick={handleLive}
			>
				<Radio aria-hidden="true" />
				{isLive ? 'Leave live' : 'Go live'}
			</button>
			<button type="button" className="dropdown-item" onClick={onShare}>
				<Share2 aria-hidden="true" />
				Share this station
			</button>
			<div className="player-options__volume is-hidden-mobile is-hidden-desktop">
				<VolumeSlider />
			</div>
		</>
	);
}
