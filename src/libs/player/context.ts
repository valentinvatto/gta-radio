import { createContext } from 'react';
import type { Player } from './types';

export const PlayerContext = createContext<Player | null>(null);
