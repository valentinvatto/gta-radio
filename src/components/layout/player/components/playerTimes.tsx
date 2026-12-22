import { usePlayer } from '@/hooks/usePlayer';
import { formatTime } from '../parts/formatTime';

interface Props {
	/** In seconds. */
	position: number;
	/** Live is one moment for everyone, so the times usually say nothing then. */
	isShownLive?: boolean;
}

export function PlayerTimes({ position, isShownLive = false }: Props) {
	const { isLive, duration, status } = usePlayer();
	if (duration === null || status === 'failed' || (isLive && !isShownLive)) return null;

	return (
		<p className="player-times">
			<span>{formatTime(position)}</span>
			<span>{formatTime(duration)}</span>
		</p>
	);
}
