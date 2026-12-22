import { useEffect, useEffectEvent, useState } from 'react';
import { usePlayer } from '@/hooks/usePlayer';
import type { Seeking } from '../types';

// Constants
const REFRESH_INTERVAL_MS = 500;

export function useSeeking(): Seeking {
	const { getPosition, seek } = usePlayer();
	const [position, setPosition] = useState(getPosition);
	const [dragged, setDragged] = useState<number | null>(null); // Null when nobody is dragging.

	const refresh = useEffectEvent(() => setPosition(getPosition()));

	useEffect(() => {
		const timer = setInterval(() => refresh(), REFRESH_INTERVAL_MS);

		return () => clearInterval(timer);
	}, []);

	function drop(next: number) {
		seek(next);
		setPosition(next); // Now, not at the next refresh: a second press of an arrow key counts from here.
		setDragged(null);
	}

	return { position: dragged ?? position, drag: setDragged, drop, release: () => setDragged(null) };
}
