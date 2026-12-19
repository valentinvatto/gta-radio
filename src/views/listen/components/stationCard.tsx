import { Pause, Play } from 'lucide-react';

// Shared
import { HeartButton } from '@radio/components/heartButton';

// Grove
import { Card } from '@valentinvatto/grove/card';
import { Image } from '@valentinvatto/grove/image';

// Dependencies
import { useFavorites } from '@radio/libs/favorites';
import { usePlayer } from '@radio/libs/player/context';

// Types
import type { RadioStation, StationList } from '@radio/libs/catalogue/types';

interface Props {
	station: RadioStation;
	/** The list it is shown in, which plays on after it. */
	list: StationList;
	/** The small line under the name; none when the list already says which game. */
	detail?: string;
}

export function StationCard({ station, list, detail }: Props) {
	// Data
	const player = usePlayer();
	const favorites = useFavorites();

	// Derived values
	const isCurrent = player.station === station;
	const isOn = isCurrent && player.isOn;
	const isLoved = favorites.includes(station.key);

	return (
		<Card
			variant="plain"
			title={station.name}
			meta={detail && <span className="station-game">{detail}</span>}
			isSelected={isCurrent}
			onPress={() => (isOn ? player.pause() : player.play(station, list))}
			media={
				<div className="station-cover">
					<Image src={station.coverUrl} alt="" radius="none" bordered={false} />
					<div className={`station-cover__heart ${isLoved ? '' : 'station-cover__heart--off'}`}>
						<HeartButton station={station} size="sm" />
					</div>
					<span className={`station-cover__play ${isOn ? 'station-cover__play--on' : ''}`} aria-hidden="true">
						{isOn ? <Pause size="1.25rem" /> : <Play size="1.25rem" />}
					</span>
				</div>
			}
		/>
	);
}
