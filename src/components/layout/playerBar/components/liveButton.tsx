import { usePlayer } from '@radio/player/context';

export function LiveButton() {
	// Data
	const { status, isLive, setLive } = usePlayer();

	// Derived values
	const isBuffering = status === 'loading';

	return (
		<button
			type="button"
			className={`player__live ${isLive ? 'player__live--on' : ''} ${isBuffering ? 'player__live--buffering' : ''}`}
			aria-label={isLive && !isBuffering ? 'Live. Press to leave live' : undefined}
			aria-disabled={isBuffering || undefined} // Not disabled, so the focus stays where it is.
			onClick={() => {
				if (!isBuffering) setLive(!isLive);
			}}
		>
			{getText(isLive, isBuffering)}
		</button>
	);
}

// Internals
function getText(isLive: boolean, isBuffering: boolean): string {
	if (isBuffering) return 'Buffering…';

	return isLive ? 'Live' : 'Go live';
}
