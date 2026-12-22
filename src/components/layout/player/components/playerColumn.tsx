import { Share2, SkipBack, SkipForward } from 'lucide-react';

// Components
import { FavoriteButton } from '@/components/favoriteButton';
import { IconButton } from '@/components/iconButton';
import { LiveButton } from './liveButton';
import { NextStation } from './nextStation';
import { OptionsMenu } from './optionsMenu';
import { PlayButton } from './playButton';
import { PlayerStatus } from './playerStatus';
import { PlayerTimes } from './playerTimes';
import { Vinyl } from './vinyl';
import { VolumeSlider } from './volumeSlider';
import { Waveform } from './waveform';

// Dependencies
import { usePlayer } from '@/hooks/usePlayer';

// Types
import type { RadioStation } from '@/libs/catalogue/types';
import type { Seeking } from '../types';

// Constants
const LONG_NAME = 14; // In letters. A longer name is set smaller, so it takes two or three lines at most.

interface Props {
	station: RadioStation;
	seeking: Seeking;
	onShare: () => void;
}

export function PlayerColumn({ station, seeking, onShare }: Props) {
	const { next, status, step } = usePlayer();
	const isLongName = station.name.length > LONG_NAME;

	return (
		<div className="player-column">
			<header className="player-column__header">
				<h2 className="player-column__heading">Now playing</h2>
				<LiveButton />
			</header>
			<div className="player-column__artwork">
				<div className="player-column__record">
					<Vinyl isSpinning={status === 'playing'} />
					<img className="player-column__sleeve" src={station.coverUrl} alt="" width={302} height={302} />
				</div>
			</div>
			<div className="player-column__station">
				<div className="player-column__names">
					<p className={`player-column__name ${isLongName ? 'player-column__name--long' : ''}`}>
						{station.name}
					</p>
					<PlayerStatus game={station.game} isPlayingSaid={false} />
				</div>
				<FavoriteButton station={station} />
			</div>
			<div>
				<Waveform station={station} seeking={seeking} />
				<div className="player-column__times">
					<PlayerTimes position={seeking.position} />
				</div>
			</div>
			<div className="player-column__transport">
				<IconButton icon={Share2} label={`Share ${station.name}`} onClick={onShare} />
				<div className="player-column__steps">
					<IconButton icon={SkipBack} label="Previous station" onClick={() => step(-1)} />
					<PlayButton />
					<IconButton icon={SkipForward} label="Next station" onClick={() => step(1)} />
				</div>
				<OptionsMenu />
			</div>
			<VolumeSlider />
			{next && <NextStation station={next} />}
		</div>
	);
}
