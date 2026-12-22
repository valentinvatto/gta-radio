import { SkipBack, SkipForward } from 'lucide-react';

// Components
import { FavoriteButton } from '@/components/favoriteButton';
import { IconButton } from '@/components/iconButton';
import { BarOptions } from './barOptions';
import { LiveButton } from './liveButton';
import { OptionsMenu } from './optionsMenu';
import { PlayButton } from './playButton';
import { PlayerStatus } from './playerStatus';
import { PlayerTimes } from './playerTimes';
import { SeekSlider } from './seekSlider';
import { VolumeSlider } from './volumeSlider';

// Dependencies
import { usePlayer } from '@/hooks/usePlayer';

// Types
import type { RadioStation } from '@/libs/catalogue/types';
import type { Seeking } from '../types';

interface Props {
	station: RadioStation;
	seeking: Seeking;
	onShare: () => void;
}

export function PlayerBar({ station, seeking, onShare }: Props) {
	const { step } = usePlayer();

	return (
		<div className="player-bar">
			<div className="player-bar__timeline">
				<SeekSlider seeking={seeking} />
			</div>
			<div className="player-bar__station">
				<img className="player-bar__cover" src={station.coverUrl} alt="" width={48} height={48} />
				<div className="player-bar__names">
					<p className="player-bar__name">{station.name}</p>
					<div className="player-bar__details">
						<PlayerStatus game={station.game} />
						<PlayerTimes position={seeking.position} />
					</div>
				</div>
				<div className="is-hidden-mobile">
					<FavoriteButton station={station} />
				</div>
			</div>
			<div className="player-bar__transport">
				<div className="is-hidden-mobile">
					<IconButton icon={SkipBack} label="Previous station" onClick={() => step(-1)} />
				</div>
				<PlayButton />
				<IconButton icon={SkipForward} label="Next station" onClick={() => step(1)} />
			</div>
			<div className="player-bar__extras">
				<div className="is-hidden-mobile">
					<LiveButton />
				</div>
				<div className="player-bar__volume is-hidden-touch">
					<VolumeSlider />
				</div>
				<OptionsMenu>
					<BarOptions station={station} seeking={seeking} onShare={onShare} />
				</OptionsMenu>
			</div>
		</div>
	);
}
