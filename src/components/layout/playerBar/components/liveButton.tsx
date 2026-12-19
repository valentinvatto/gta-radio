import { usePlayer } from '@radio/libs/player/context';

export function LiveButton() {
	// Data
	const { isStarting, isLive, setLive } = usePlayer();

	return (
		<button
			type="button"
			className={`player__live ${isLive ? 'player__live--on' : ''}`}
			aria-label={isLive ? 'Live. Press to leave live' : undefined}
			aria-disabled={isStarting || undefined} // Not disabled, so the focus stays where it is.
			onClick={() => {
				if (!isStarting) setLive(!isLive); // Where live is on the recording isn't known yet.
			}}
		>
			{isLive ? 'Live' : 'Go live'}
		</button>
	);
}
