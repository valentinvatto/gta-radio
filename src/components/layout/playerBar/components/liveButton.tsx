import { usePlayer } from '@radio/player/context';
import { Spinner } from '@valentinvatto/grove/spinner';

export function LiveButton() {
	// Data
	const { status, isLive, setLive } = usePlayer();

	// Derived values
	const isBuffering = status === 'loading';
	const text = isLive ? 'Live' : 'Go live';

	return (
		<button
			type="button"
			className={`player__live ${isLive ? 'player__live--on' : ''} ${isBuffering ? 'player__live--buffering' : ''}`}
			aria-label={getName(isLive, isBuffering)}
			aria-disabled={isBuffering || undefined} // Not disabled, so the focus stays where it is.
			onClick={() => {
				if (!isBuffering) setLive(!isLive);
			}}
		>
			{isBuffering ? (
				<span className="player__live-spinner">
					<Spinner size={20} label={null} tone="current" />
				</span>
			) : (
				text
			)}
		</button>
	);
}

// Internals
/** Only where the button's own text doesn't say it. */
function getName(isLive: boolean, isBuffering: boolean): string | undefined {
	if (isBuffering) return 'Buffering';

	return isLive ? 'Live. Press to leave live' : undefined;
}
