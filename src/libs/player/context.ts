import { createContext, use } from 'react';
import type { Player } from './types';

// Constants
export const PlayerContext = createContext<Player | null>(null);

// Functions
export function usePlayer(): Player {
	const player = use(PlayerContext);
	if (!player) throw new Error('usePlayer needs a PlayerProvider above it.');

	return player;
}
