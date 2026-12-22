/** "4:05", or "1:04:05" from an hour on. */
export function formatTime(seconds: number): string {
	const minutes = Math.floor(seconds / 60);
	const rest = pad(Math.floor(seconds % 60));

	return minutes < 60 ? `${minutes}:${rest}` : `${Math.floor(minutes / 60)}:${pad(minutes % 60)}:${rest}`;
}

function pad(value: number): string {
	return String(value).padStart(2, '0');
}
