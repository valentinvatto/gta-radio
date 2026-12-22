import { useEffect, useRef, type RefObject } from 'react';
import { useLocation } from 'react-router';
import { readStation } from '@/libs/address';
import type { RadioStation } from '@/libs/catalogue/types';

/** Brings a station's card into view for someone who arrives through a link to it. */
export function useSharedCard(station: RadioStation): RefObject<HTMLDivElement | null> {
	const cardRef = useRef<HTMLDivElement>(null);
	const { key, search } = useLocation();

	useEffect(() => {
		if (key !== 'default') return; // The router's name for the address the visit began with.
		if (readStation(new URLSearchParams(search)) !== station) return;

		const [visit] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]; // What this name always gives.
		if (visit?.type !== 'navigate') return; // After a reload or Back, the browser returns to where they were.

		cardRef.current?.scrollIntoView({ block: 'nearest' });
	}, [key, search, station]);

	return cardRef;
}
