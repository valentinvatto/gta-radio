import { usePlayer } from '@/hooks/usePlayer';

export function LiveButton() {
	const { isStarting, isLive, setLive } = usePlayer();

	function handleClick() {
		if (!isStarting) setLive(!isLive); // Where live is on the recording isn't known yet.
	}

	return (
		<button
			type="button"
			className={`live-button ${isLive ? 'live-button--on' : ''}`}
			aria-label={isLive ? 'Live. Press to leave live' : undefined}
			aria-disabled={isStarting || undefined} // Not disabled, so the focus stays where it is.
			onClick={handleClick}
		>
			{isLive ? 'Live' : 'Go live'}
		</button>
	);
}
