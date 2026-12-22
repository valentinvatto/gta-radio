import { Volume2, VolumeX } from 'lucide-react';
import type { CSSProperties } from 'react';
import { usePlayer } from '@/hooks/usePlayer';

export function VolumeSlider() {
	const { volume, setVolume } = usePlayer();
	const Icon = volume === 0 ? VolumeX : Volume2;
	const percentage = `${Math.round(volume * 100)}%`;
	const level = { '--player-range-value': volume } as CSSProperties; // React's type has no custom properties.

	return (
		<div className="player-volume">
			<Icon aria-hidden="true" />
			<input
				type="range"
				className="player-range"
				style={level}
				aria-label="Volume"
				aria-valuetext={percentage}
				min={0}
				max={1}
				step={0.01}
				value={volume}
				onChange={(event) => setVolume(Number(event.target.value))}
			/>
			<span className="player-volume__percentage" aria-hidden="true">
				{percentage}
			</span>
		</div>
	);
}
