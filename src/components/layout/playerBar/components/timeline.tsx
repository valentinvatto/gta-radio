import { useEffect, useRef, type CSSProperties } from 'react';

// Dependencies
import { usePlayer } from '@radio/player/context';

interface Props {
	/** In seconds. */
	position: number;
	/** All the way along a drag. */
	onDrag: (position: number) => void;
	/** Once, where it is let go. */
	onDrop: (position: number) => void;
}

// The thin line along the top of the player. Not Grove's Slider, whose thumb is too big for an edge.
export function Timeline({ position, onDrag, onDrop }: Props) {
	// Data
	const { duration } = usePlayer();

	// State
	const inputRef = useRef<HTMLInputElement>(null);

	// Derived values
	const played = { '--played': duration ? position / duration : 0 } as CSSProperties; // React's type has no custom properties.

	// Effects
	useEffect(() => {
		const input = inputRef.current;

		function handleChange() {
			if (input) onDrop(Number(input.value));
		}

		// The browser's own "change" comes once, at the end, for a mouse, a finger, a key and a screen reader.
		// React's onChange comes all the way along.
		input?.addEventListener('change', handleChange);

		return () => input?.removeEventListener('change', handleChange);
	}, [onDrop]);

	return (
		<input
			ref={inputRef}
			type="range"
			className="player__timeline"
			style={played}
			aria-label="Position in the recording"
			aria-valuetext={`${Math.floor(position / 60)} of ${Math.floor((duration ?? 0) / 60)} minutes`}
			disabled={duration === null} // Not on every wait: that would take the focus away after each move.
			min={0}
			max={duration ?? 1}
			step={5}
			value={duration === null ? 0 : position}
			onChange={(event) => onDrag(Number(event.target.value))}
		/>
	);
}
