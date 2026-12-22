import { usePlayer } from '@/hooks/usePlayer';
import type { Game } from '@/libs/catalogue/types';

// Constants
const TEXTS = {
	loading: 'Buffering',
	playing: 'Playing',
	paused: 'Paused',
	failed: 'No signal. Try again?',
};

interface Props {
	game: Game;
	/** Whether "On air" can be seen. Screen readers always hear it. */
	isPlayingSaid?: boolean;
}

export function PlayerStatus({ game, isPlayingSaid = true }: Props) {
	const { status, isLive } = usePlayer();
	const isOnAir = isLive && status === 'playing';
	const isSeen = status !== 'playing' || (isOnAir && isPlayingSaid);

	return (
		<div className={`player-status player-status--${status}`}>
			{/* Always there, so screen readers hear it change. */}
			<span
				role="status"
				className={`player-status__text ${isOnAir ? 'player-status__text--on-air' : ''} ${isSeen ? '' : 'is-sr-only'}`}
			>
				{isOnAir ? 'On air' : TEXTS[status]}
			</span>
			<span className="player-status__game">{game.shortName}</span>
		</div>
	);
}
