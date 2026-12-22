import { use } from 'react';
import { PlayerContext } from '@/libs/player/context';
import type { Player } from '@/libs/player/types';

export function usePlayer(): Player {
	const player = use(PlayerContext);
	if (!player) throw new Error('usePlayer needs a PlayerProvider above it.');

	return player;
}
