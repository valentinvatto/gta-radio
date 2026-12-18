import { useEffect } from 'react';
import type { Player } from './types';

/** Shows the station on the lock screen and lets headphones and media keys control it. */
export function useMediaSession({ station, status, play, pause, step }: Player): void {
	useEffect(() => {
		if (!station || !('mediaSession' in navigator)) return;

		navigator.mediaSession.metadata = new MediaMetadata({
			title: station.name,
			artist: station.game.name,
			artwork: [{ src: station.coverUrl }],
		});
	}, [station]);

	useEffect(() => {
		if (!station || !('mediaSession' in navigator)) return;

		navigator.mediaSession.playbackState = status === 'paused' || status === 'failed' ? 'paused' : 'playing';
		navigator.mediaSession.setActionHandler('play', () => play(station));
		navigator.mediaSession.setActionHandler('pause', pause);
		navigator.mediaSession.setActionHandler('previoustrack', () => step(-1));
		navigator.mediaSession.setActionHandler('nexttrack', () => step(1));
	}, [station, status, play, pause, step]);
}
