import { useEffect } from 'react';
import { useLocation } from '@tanstack/react-router';

// Dependencies
import { site } from '@radio/seo/site';
import { findPage } from '@radio/seo/pages';
import { usePlayer } from '@radio/player/context';

// The tab names what is on air, so someone with ten tabs finds the radio. Otherwise it names the page.
export function TabTitle() {
	// Data
	const { station, isOn } = usePlayer();
	const { pathname } = useLocation();

	// Derived values
	const title =
		station && isOn ? `▶ ${station.name} · ${station.game.shortName} | ${site.name}` : findPage(pathname).title;

	// Effects
	useEffect(() => {
		document.title = title;
	}, [title]);

	return null;
}
