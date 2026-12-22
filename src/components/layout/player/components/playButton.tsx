import { Pause, Play, RotateCw } from 'lucide-react';
import { IconButton } from '@/components/iconButton';
import { usePlayer } from '@/hooks/usePlayer';

// Constants
const ACTIONS = {
	loading: { icon: Pause, label: 'Pause' },
	playing: { icon: Pause, label: 'Pause' },
	paused: { icon: Play, label: 'Play' },
	failed: { icon: RotateCw, label: 'Try again' },
};

export function PlayButton() {
	const { status, isOn, isStarting, pause, resume } = usePlayer();
	const { icon, label } = ACTIONS[status];

	return (
		<IconButton
			icon={icon}
			label={label}
			variant="primary"
			isLoading={isStarting}
			className={`play-button play-button--${status}`}
			onClick={isOn ? pause : resume}
		/>
	);
}
