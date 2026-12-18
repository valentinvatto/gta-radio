import { Pause, Play, RotateCw, SkipBack, SkipForward, Volume2 } from 'lucide-react';

// Components
import { Timeline } from './components/timeline';

// Shared
import { HeartButton } from '@radio/components/heartButton';

// Grove
import { Text } from '@valentinvatto/grove/text';
import { Image } from '@valentinvatto/grove/image';
import { Slider } from '@valentinvatto/grove/slider';
import { Container } from '@valentinvatto/grove/container';
import { IconButton } from '@valentinvatto/grove/iconButton';

// Dependencies
import { usePlayer } from '@radio/player/context';

// Constants
const STATUS = {
	loading: { text: 'Tuning in, please wait…', icon: Pause, action: 'Pause' },
	playing: { text: 'Playing', icon: Pause, action: 'Pause' },
	paused: { text: 'Paused', icon: Play, action: 'Play' },
	failed: { text: 'No signal. Try again?', icon: RotateCw, action: 'Try again' },
};

export function PlayerBar() {
	// Data
	const { station, status, isLive, volume, toggle, step, setVolume } = usePlayer();
	if (!station) return null;

	// Derived values
	const { text, icon, action } = STATUS[status];

	return (
		<section className="player" aria-label="Player">
			<Container>
				<div className="player__box">
					<div className="player__cover">
						<Image src={station.coverUrl} alt="" radius="control" bordered={false} priority />
					</div>
					<div>
						<Text variant="title" as="p" truncate>
							{station.name}
						</Text>
						<div role="status">
							<Text variant="caption" tone="soft" truncate={2}>
								{status === 'playing' && isLive ? 'On air' : text}
							</Text>
						</div>
					</div>
					<div className="player__controls">
						<HeartButton station={station} />
						<div className="player__more">
							<IconButton icon={SkipBack} aria-label="Previous station" onPress={() => step(-1)} />
						</div>
						<IconButton icon={icon} aria-label={action} variant="primary" onPress={() => toggle(station)} />
						<div className="player__more">
							<IconButton icon={SkipForward} aria-label="Next station" onPress={() => step(1)} />
						</div>
						<div className="player__volume">
							<Slider
								label="Volume"
								hideLabel
								showValue={false}
								startIcon={Volume2}
								minValue={0}
								maxValue={1}
								step={0.01}
								value={volume}
								formatOptions={{ style: 'percent' }}
								onChange={setVolume}
							/>
						</div>
					</div>
					<Timeline />
				</div>
			</Container>
		</section>
	);
}
