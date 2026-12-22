import { useEffect, useEffectEvent, useRef, type CSSProperties } from 'react';
import { usePlayer } from '@/hooks/usePlayer';
import type { Seeking } from '../types';

// Constants
const STEP_SECONDS = 5;

interface Props {
	seeking: Seeking;
}

export function SeekSlider({ seeking: { position, drag, drop, release } }: Props) {
	const { duration } = usePlayer();
	const inputRef = useRef<HTMLInputElement>(null);

	// Derived values
	const played = { '--player-range-value': duration ? position / duration : 0 } as CSSProperties; // React's type has no custom properties.

	// Effects
	const handleDrop = useEffectEvent(drop);

	useEffect(() => {
		const input = inputRef.current;

		function handleChange() {
			if (input) handleDrop(Number(input.value));
		}

		// The browser's own "change" comes once, at the end, for a mouse, a finger, a key and a screen reader.
		// React's onChange comes all the way along.
		input?.addEventListener('change', handleChange);

		return () => input?.removeEventListener('change', handleChange);
	}, []);

	return (
		<input
			ref={inputRef}
			type="range"
			className="player-range player-range--seek"
			style={played}
			aria-label="Position in the recording"
			aria-valuetext={`${Math.floor(position / 60)} of ${Math.floor((duration ?? 0) / 60)} minutes`}
			disabled={duration === null} // Not on every wait: that would take the focus away after each move.
			min={0}
			max={duration ?? 1}
			step={STEP_SECONDS}
			value={duration === null ? 0 : position}
			onChange={(event) => drag(Number(event.target.value))}
			onPointerUp={() => setTimeout(release)} // After "change", which comes later in the same press.
			onPointerCancel={release}
		/>
	);
}
