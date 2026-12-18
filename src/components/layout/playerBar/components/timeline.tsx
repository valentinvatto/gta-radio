import { Repeat } from 'lucide-react';
import { useEffect, useState } from 'react';

// Grove
import { Text } from '@valentinvatto/grove/text';
import { Slider } from '@valentinvatto/grove/slider';
import { IconButton } from '@valentinvatto/grove/iconButton';

// Dependencies
import { usePlayer } from '@radio/player/context';

export function Timeline() {
	// Data
	const { duration, isLive, isLooping, getPosition, seek, setLive, setLooping } = usePlayer();

	// State
	const [position, setPosition] = useState(getPosition);
	const [dragged, setDragged] = useState<number | null>(null); // Null when nobody is dragging.

	// Derived values
	const shown = dragged ?? position;

	// Effects
	useEffect(() => {
		const timer = setInterval(() => setPosition(getPosition()), 500);

		return () => clearInterval(timer);
	}, [getPosition]);

	// Handlers
	function handleDrop(minutes: number) {
		seek(minutes * 60);
		setPosition(minutes * 60);
		setDragged(null);
	}

	// The line counts in minutes, because that is how a screen reader says it.
	return (
		<div className="player__timeline">
			<div className="player__time">
				<Text variant="caption">{formatTime(duration === null ? 0 : shown)}</Text>
			</div>
			<Slider
				label="Position in the recording"
				hideLabel
				showValue={false}
				isDisabled={duration === null}
				minValue={0}
				maxValue={(duration ?? 60) / 60}
				step={0.05}
				value={duration === null ? 0 : shown / 60}
				formatOptions={{ style: 'unit', unit: 'minute', unitDisplay: 'long', maximumFractionDigits: 0 }}
				onChange={(minutes) => setDragged(minutes * 60)}
				onChangeEnd={handleDrop}
			/>
			<div className="player__time">
				<Text variant="caption">{duration === null ? '–' : formatTime(duration)}</Text>
			</div>
			<button
				type="button"
				className={`player__live ${isLive ? 'player__live--on' : ''}`}
				aria-label={isLive ? 'Live. Press to leave live' : undefined}
				onClick={() => setLive(!isLive)}
			>
				{isLive ? 'LIVE' : 'Back to live'}
			</button>
			<IconButton
				icon={Repeat}
				size="sm"
				aria-label="Loop this station"
				isSelected={isLive || isLooping}
				isDisabled={isLive} // A live station always goes round.
				onSelectedChange={setLooping}
			/>
		</div>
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
