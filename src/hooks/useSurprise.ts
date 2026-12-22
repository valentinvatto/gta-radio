import { STATIONS } from '@/libs/catalogue';
import { usePlayer } from './usePlayer';

/** Gives what starts any station but the one in the player. */
export function useSurprise(): () => void {
	const { station, play } = usePlayer();

	function playSurprise() {
		const others = STATIONS.filter((other) => other !== station);
		play(others[Math.floor(Math.random() * others.length)], 'all');
	}

	return playSurprise;
}
