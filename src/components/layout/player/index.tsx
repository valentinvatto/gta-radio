import { useState } from 'react';
import { usePlayer } from '@/hooks/usePlayer';
import type { RadioStation } from '@/libs/catalogue/types';
import { EmptyPlayer } from './components/emptyPlayer';
import { ShareDialog } from './components/shareDialog';
import { StationPlayer } from './components/stationPlayer';

export function Player() {
	const { station } = usePlayer();
	const [shared, setShared] = useState<RadioStation | null>(null); // Stays the same if the next station starts meanwhile.

	return (
		<section className={`player ${station ? '' : 'player--empty'}`} aria-label="Player">
			{station ? <StationPlayer station={station} onShare={() => setShared(station)} /> : <EmptyPlayer />}
			{shared && <ShareDialog station={shared} onClose={() => setShared(null)} />}
		</section>
	);
}
