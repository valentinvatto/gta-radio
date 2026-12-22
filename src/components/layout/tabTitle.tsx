import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { usePlayer } from '@/hooks/usePlayer';
import { SITE } from '@/libs/site';

// Constants
const TITLES: Record<string, string> = {
	'/': `${SITE.name} - Listen`,
	'/downloads': `${SITE.name} - Downloads`,
	'/about': `${SITE.name} - About`,
};

/** Names what is on air, so someone with ten tabs finds the radio. Otherwise it names the page. */
export function TabTitle() {
	const { station, isOn } = usePlayer();
	const { pathname } = useLocation();

	const pageTitle = TITLES[pathname] ?? `${SITE.name} - Nothing on this frequency`;
	const title = station && isOn ? `▶ ${station.name} · ${station.game.shortName} | ${SITE.name}` : pageTitle;

	useEffect(() => {
		document.title = title;
	}, [title]);

	return null;
}
