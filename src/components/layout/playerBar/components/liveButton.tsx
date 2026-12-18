import { usePlayer } from '@radio/player/context';

export function LiveButton() {
	// Data
	const { status, isLive, setLive } = usePlayer();

	// Derived values
	const isLoading = status === 'loading'; // Where live is on the recording isn't known yet.

	return (
		<button
			type="button"
			className={`player__live ${isLive ? 'player__live--on' : ''}`}
			aria-label={isLive ? 'Live. Press to leave live' : undefined}
			aria-disabled={isLoading || undefined} // Not disabled, so the focus stays where it is.
			onClick={() => {
				if (!isLoading) setLive(!isLive);
			}}
		>
			{isLive ? 'Live' : 'Go live'}
		</button>
	);
}
