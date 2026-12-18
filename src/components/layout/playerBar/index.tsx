import { useCallback, useEffect, useState, type CSSProperties } from 'react';
import { Pause, Play, Repeat, RotateCw, SkipBack, SkipForward, X } from 'lucide-react';

// Components
import { Timeline } from './components/timeline';
import { LiveButton } from './components/liveButton';
import { ShareButton } from './components/shareButton';
import { VolumeButton } from './components/volumeButton';

// Shared
import { HeartButton } from '@radio/components/heartButton';

// Grove
import { Text } from '@valentinvatto/grove/text';
import { Image } from '@valentinvatto/grove/image';
import { Spinner } from '@valentinvatto/grove/spinner';
import { Container } from '@valentinvatto/grove/container';
import { IconButton } from '@valentinvatto/grove/iconButton';

// Dependencies
import { usePlayer } from '@radio/player/context';

// Constants
const STATUS = {
	loading: { text: 'Tuning in', icon: Pause, action: 'Pause' },
	playing: { text: 'Playing', icon: Pause, action: 'Pause' },
	paused: { text: 'Paused', icon: Play, action: 'Play' },
	failed: { text: 'No signal. Try again?', icon: RotateCw, action: 'Try again' },
};

export function PlayerBar() {
	// Data
	const {
		station,
		status,
		duration,
		isOn,
		isLive,
		isLooping,
		getPosition,
		seek,
		pause,
		resume,
		step,
		stop,
		setLooping,
	} = usePlayer();

	// State
	const [position, setPosition] = useState(getPosition);
	const [dragged, setDragged] = useState<number | null>(null); // Null when nobody is dragging.

	// Effects
	useEffect(() => {
		const timer = setInterval(() => setPosition(getPosition()), 500);

		return () => clearInterval(timer);
	}, [getPosition]);

	// Handlers
	const handleDrop = useCallback(
		(next: number) => {
			seek(next);
			setPosition(next); // Now, not at the next tick: a second press of an arrow key counts from here.
			setDragged(null);
		},
		[seek]
	);

	if (!station) return null;

	// Derived values
	const { text, icon, action } = STATUS[status];
	const shown = dragged ?? position;
	const played = { '--played': duration ? shown / duration : 0 } as CSSProperties; // React's type has no custom properties.
	const hasTime = !isLive && duration !== null && status !== 'failed';

	return (
		<section className="player" aria-label="Player">
			<Container>
				<div className={`player__box ${isLive ? 'player__box--live' : ''}`} style={played}>
					<Timeline position={shown} onDrag={setDragged} onDrop={handleDrop} />
					<div className="player__station">
						<div className="player__cover">
							<Image src={station.coverUrl} alt="" radius="control" bordered={false} priority />
						</div>
						<div className="player__name">
							<Text variant="title" as="p" truncate>
								{station.name}
							</Text>
							<div className={`player__status ${hasTime ? 'player__status--timed' : ''}`}>
								<div role="status">
									<Text variant="caption" tone="soft" truncate>
										{status === 'playing' && isLive ? 'On air' : text}
									</Text>
								</div>
								{hasTime && (
									<Text variant="caption" tone="soft" truncate>
										{formatTime(shown)} / {formatTime(duration)}
									</Text>
								)}
							</div>
						</div>
						<div className="player__wide">
							<HeartButton station={station} />
						</div>
					</div>
					<div className="player__buttons">
						<div className="player__more">
							<IconButton icon={SkipBack} aria-label="Previous station" onPress={() => step(-1)} />
						</div>
						<div className="player__play">
							<IconButton
								icon={icon}
								aria-label={action}
								variant="primary"
								onPress={isOn ? pause : resume}
							/>
							{/* Around the icon, not Grove's isLoading: that ignores presses, and a slow station must be easy to stop. */}
							{status === 'loading' && (
								<span className="player__spinner">
									<Spinner size={32} tone="current" label={null} />
								</span>
							)}
						</div>
						<div className="player__more">
							<IconButton icon={SkipForward} aria-label="Next station" onPress={() => step(1)} />
						</div>
					</div>
					<div className="player__buttons player__buttons--end">
						{!isLive && (
							<div className="player__loop">
								<IconButton
									icon={Repeat}
									aria-label="Loop this station"
									isSelected={isLooping}
									onSelectedChange={setLooping}
								/>
							</div>
						)}
						<LiveButton />
						<div className="player__wide">
							<VolumeButton />
						</div>
						<div className="player__share">
							<ShareButton station={station} />
						</div>
						<IconButton icon={X} aria-label="Close the player" onPress={stop} />
					</div>
				</div>
			</Container>
		</section>
	);
}

// Internals
function formatTime(seconds: number): string {
	const minutes = Math.floor(seconds / 60);
	const rest = String(Math.floor(seconds % 60)).padStart(2, '0');

	return minutes < 60
		? `${minutes}:${rest}`
		: `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}:${rest}`;
}
