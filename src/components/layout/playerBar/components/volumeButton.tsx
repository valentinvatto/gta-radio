import { Volume2, VolumeX } from 'lucide-react';
import { Slider } from '@valentinvatto/grove/slider';
import { Popover } from '@valentinvatto/grove/popover';
import { IconButton } from '@valentinvatto/grove/iconButton';
import { usePlayer } from '@radio/libs/player/context';

export function VolumeButton() {
	// Data
	const { volume, setVolume } = usePlayer();

	return (
		<Popover
			trigger={<IconButton icon={volume === 0 ? VolumeX : Volume2} aria-label="Volume" />}
			aria-label="Volume"
			placement="top"
			padding="md"
		>
			<div className="player__volume">
				<Slider
					label="Volume"
					minValue={0}
					maxValue={1}
					step={0.01}
					value={volume}
					formatOptions={{ style: 'percent' }}
					onChange={setVolume}
				/>
			</div>
		</Popover>
	);
}
