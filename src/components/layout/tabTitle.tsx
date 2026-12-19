import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { site } from '@radio/libs/site';
import { usePlayer } from '@radio/libs/player/context';

// Constants
const TITLES: Record<string, string> = {
	'/': `${site.name} - Listen`,
	'/downloads': `${site.name} - Downloads`,
	'/about': `${site.name} - About`,
};

// The tab names what is on air, so someone with ten tabs finds the radio. Otherwise it names the page.
export function TabTitle() {
	// Data
	const { station, isOn } = usePlayer();
	const { pathname } = useLocation();

	// Derived values
	const pageTitle = TITLES[pathname] ?? `${site.name} - Nothing on this frequency`;
	const title = station && isOn ? `▶ ${station.name} · ${station.game.shortName} | ${site.name}` : pageTitle;

	// Effects
	useEffect(() => {
		document.title = title;
	}, [title]);

	return null;
}
