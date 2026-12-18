import { usePlayer } from '@radio/player/context';

export function LiveButton() {
	// Data
	const { isLive, setLive } = usePlayer();

	return (
		<button
			type="button"
			className={`player__live ${isLive ? 'player__live--on' : ''}`}
			aria-label={isLive ? 'Live. Press to leave live' : undefined}
			onClick={() => setLive(!isLive)}
		>
			{isLive ? 'Live' : 'Go live'}
		</button>
	);
}
